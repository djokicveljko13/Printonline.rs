using UglyToad.PdfPig;
using UglyToad.PdfPig.Exceptions;
using UglyToad.PdfPig.Tokens;

namespace PrintOnline.Api.Files;

public static class CitanjePdf
{
    // Čita broj i veličinu strana PDF ili AI fajla.
    // Zvati tek pošto PrepoznajFormat potvrdi da je fajl PDF.
    public static PodaciPdf Procitaj(string putanja)
    {
        try
        {
            using var dokument = PdfDocument.Open(putanja);

            if (dokument.NumberOfPages > 2)
            {
                return new PodaciPdf { Greska = "PDF ima više od 2 strane." };
            }

            var podaci = new PodaciPdf();

            // Strane u PDF-u se broje od 1.
            for (int broj = 1; broj <= dokument.NumberOfPages; broj++)
            {
                var strana = dokument.GetPage(broj);

                double sirina = strana.Width;
                double visina = strana.Height;

                // BleedBox je format sa prepustom. Ako postoji, merimo njega, a ne ceo list,
                // jer list sa oznakama za sečenje ume da bude veći.
                if (strana.Dictionary.TryGet<ArrayToken>(NameToken.Create("BleedBox"), out var okvir))
                {
                    // Okvir su dva suprotna ugla: [x1 y1 x2 y2].
                    double x1 = ((NumericToken)okvir.Data[0]).Double;
                    double y1 = ((NumericToken)okvir.Data[1]).Double;
                    double x2 = ((NumericToken)okvir.Data[2]).Double;
                    double y2 = ((NumericToken)okvir.Data[3]).Double;

                    sirina = Math.Abs(x2 - x1);
                    visina = Math.Abs(y2 - y1);
                }

                if (sirina <= 0 || visina <= 0)
                {
                    return new PodaciPdf { Greska = "Strana u PDF-u nema ispravnu veličinu." };
                }

                podaci.Strane.Add(new StranaPdf
                {
                    SirinaMm = UMilimetre(sirina),
                    VisinaMm = UMilimetre(visina)
                });
            }

            return podaci;
        }
        catch (PdfDocumentEncryptedException)
        {
            return new PodaciPdf { Greska = "PDF je zaključan lozinkom." };
        }
        catch (Exception)
        {
            // Za oštećen fajl biblioteka baca razne vrste grešaka, zato ovde hvatamo sve.
            return new PodaciPdf { Greska = "PDF je oštećen ili ne može da se otvori." };
        }
    }

    // 1 inč = 72 tačke = 25,4 mm.
    private static double UMilimetre(double tacke)
    {
        return tacke * 25.4 / 72;
    }
}
