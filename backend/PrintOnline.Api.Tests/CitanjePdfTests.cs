using System.Text;
using PrintOnline.Api.Files;
using UglyToad.PdfPig.Writer;

namespace PrintOnline.Api.Tests;

public class CitanjePdfTests
{
    [Theory]
    [InlineData(1)]
    [InlineData(2)]
    public void Procitaj_IspravanPdf_VracaStraneUMilimetrima(int brojStrana)
    {
        var putanja = NapraviPdf(brojStrana, 93, 53);

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Null(podaci.Greska);
        Assert.Equal(brojStrana, podaci.Strane.Count);

        // Poslednji broj je na koliko decimala poredimo.
        foreach (var strana in podaci.Strane)
        {
            Assert.Equal(93, strana.SirinaMm, 1);
            Assert.Equal(53, strana.VisinaMm, 1);
        }
    }

    [Fact]
    public void Procitaj_TriStrane_VracaGresku()
    {
        var putanja = NapraviPdf(3, 93, 53);

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Equal("PDF ima više od 2 strane.", podaci.Greska);
    }

    [Fact]
    public void Procitaj_OstecenFajl_VracaGresku()
    {
        var putanja = Path.GetTempFileName();
        File.WriteAllBytes(putanja, Encoding.ASCII.GetBytes("%PDF-1.7 ovo nije pdf"));

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Equal("PDF je oštećen ili ne može da se otvori.", podaci.Greska);
    }

    [Fact]
    public void Procitaj_StranaVelicineNula_VracaGresku()
    {
        var putanja = NapraviPdf(1, 0, 0);

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Equal("Strana u PDF-u nema ispravnu veličinu.", podaci.Greska);
    }

    [Fact]
    public void Procitaj_ZakljucanPdf_VracaGresku()
    {
        // Ručno napisan mali PDF. Deo /Encrypt kaže da je šifrovan, a /O i /U su
        // izmišljeni (po 32 bajta), pa ga biblioteka ne može otključati bez lozinke.
        var izmisljeno = new string('1', 64);
        var sadrzaj =
            "%PDF-1.4\n" +
            "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n" +
            "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n" +
            "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 200 100] >> endobj\n" +
            "4 0 obj << /Filter /Standard /V 1 /R 2 /P -4 /O <" + izmisljeno + "> /U <" + izmisljeno + "> >> endobj\n" +
            "trailer << /Size 5 /Root 1 0 R /Encrypt 4 0 R/ID [<0123456789ABCDEF> <0123456789ABCDEF>] >>\n" +
            "%%EOF";

        var putanja = Path.GetTempFileName();
        File.WriteAllBytes(putanja, Encoding.ASCII.GetBytes(sadrzaj));

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Equal("PDF je zaključan lozinkom.", podaci.Greska);
    }

    // Ceo list je 110 x 70 mm (ima mesta za oznake za sečenje). Merimo BleedBox, a ne list.
    [Theory]
    [InlineData(93, 53)] // oznake za sečenje i prepust
    [InlineData(90, 50)] // oznake, ali bez prepusta
    public void Procitaj_PdfSaBleedBox_VracaMereOkvira(double sirinaOkvira, double visinaOkvira)
    {
        var putanja = NapraviPdfSaBleedBox(110, 70, sirinaOkvira, visinaOkvira);

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Null(podaci.Greska);
        Assert.Equal(sirinaOkvira, podaci.Strane[0].SirinaMm, 1);
        Assert.Equal(visinaOkvira, podaci.Strane[0].VisinaMm, 1);
    }

    [Fact]
    public void Procitaj_PdfBezBleedBox_VracaMereCeleStrane()
    {
        var putanja = NapraviPdf(1, 110, 70);

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Equal(110, podaci.Strane[0].SirinaMm, 1);
        Assert.Equal(70, podaci.Strane[0].VisinaMm, 1);
    }

    [Fact]
    public void Procitaj_BleedBoxVelicineNula_VracaGresku()
    {
        var putanja = NapraviPdfSaBleedBox(110, 70, 0, 0);

        var podaci = CitanjePdf.Procitaj(putanja);
        File.Delete(putanja);

        Assert.Equal("Strana u PDF-u nema ispravnu veličinu.", podaci.Greska);
    }

    // PdfDocumentBuilder ne ume da doda BleedBox, pa ovaj mali PDF pišemo ručno.
    private static string NapraviPdfSaBleedBox(double listSirina, double listVisina, double okvirSirina, double okvirVisina)
    {
        // Invariant: decimalni znak mora biti tačka, a na srpskom Windows-u bi bio zarez.
        var list = FormattableString.Invariant($"[0 0 {listSirina * 72 / 25.4} {listVisina * 72 / 25.4}]");
        var okvir = FormattableString.Invariant($"[0 0 {okvirSirina * 72 / 25.4} {okvirVisina * 72 / 25.4}]");

        var sadrzaj =
            "%PDF-1.4\n" +
            "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n" +
            "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n" +
            "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox " + list + " /BleedBox " + okvir + " >> endobj\n" +
            "trailer << /Size 4 /Root 1 0 R >>\n" +
            "%%EOF";

        var putanja = Path.GetTempFileName();
        File.WriteAllBytes(putanja, Encoding.ASCII.GetBytes(sadrzaj));

        return putanja;
    }

    // Pravi PDF sa praznim stranama zadate veličine i vraća putanju do njega.
    private static string NapraviPdf(int brojStrana, double sirinaMm, double visinaMm)
    {
        var graditelj = new PdfDocumentBuilder();

        for (int i = 0; i < brojStrana; i++)
        {
            // PDF meri u tačkama: 1 inč = 72 tačke = 25,4 mm.
            graditelj.AddPage(sirinaMm * 72 / 25.4, visinaMm * 72 / 25.4);
        }

        var putanja = Path.GetTempFileName();
        File.WriteAllBytes(putanja, graditelj.Build());

        return putanja;
    }
}
