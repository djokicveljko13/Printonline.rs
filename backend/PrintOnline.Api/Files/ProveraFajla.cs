using System.Text;

namespace PrintOnline.Api.Files;

public static class ProveraFajla
{
    // Prepoznaje format po prvim bajtovima fajla. Vraća null ako format ne primamo.
    public static DozvoljeniFormat? PrepoznajFormat(byte[] pocetakFajla)
    {
        var jpgPotpis = new byte[] { 0xFF, 0xD8, 0xFF };
        var pngPotpis = new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A };
        var tiffPotpisII = new byte[] { 0x49, 0x49, 0x2A, 0x00 };
        var tiffPotpisMM = new byte[] { 0x4D, 0x4D, 0x00, 0x2A };
        var psdPotpis = Encoding.ASCII.GetBytes("8BPS");
        var pdfPotpis = Encoding.ASCII.GetBytes("%PDF-");

        if (PocinjeSa(pocetakFajla, jpgPotpis))
        {
            return DozvoljeniFormat.Jpg;
        }

        if (PocinjeSa(pocetakFajla, pngPotpis))
        {
            return DozvoljeniFormat.Png;
        }

        if (PocinjeSa(pocetakFajla, tiffPotpisII) || PocinjeSa(pocetakFajla, tiffPotpisMM))
        {
            return DozvoljeniFormat.Tiff;
        }

        if (PocinjeSa(pocetakFajla, psdPotpis))
        {
            return DozvoljeniFormat.Psd;
        }

        if (PocinjeSa(pocetakFajla, pdfPotpis))
        {
            return DozvoljeniFormat.Pdf;
        }

        return null;
    }

    // Vraća poruku za kupca ako veličina nije dozvoljena, a null ako je u redu.
    public static string? ProveriVelicinu(long velicinaUBajtovima)
    {
        // 200 MB, a 1 MB = 1024 x 1024 bajtova.
        long najvecaVelicina = 200 * 1024 * 1024;

        if (velicinaUBajtovima <= 0)
        {
            return "Fajl je prazan.";
        }

        if (velicinaUBajtovima > najvecaVelicina)
        {
            return "Fajl je veći od 200 MB.";
        }

        return null;
    }

    // Koliko piksela slike pada na jedan inč otiska, zaokruženo na ceo broj.
    public static int IzracunajPpi(int pikseli, int milimetri)
    {
        // 1 inč = 25,4 mm.
        double inci = milimetri / 25.4;
        double ppi = pikseli / inci;

        return (int)Math.Round(ppi, MidpointRounding.AwayFromZero);
    }

    // Boja semafora za dati PPI. Granice zavise od grupe proizvoda.
    public static NivoProvere OceniRezoluciju(int ppi, GrupaStampe grupa)
    {
        int zelenoOd;
        int zutoOd;

        // Privremeni pragovi iz plana, deo 5.3.
        if (grupa == GrupaStampe.SitnaStampa)
        {
            zelenoOd = 300;
            zutoOd = 150;
        }
        else if (grupa == GrupaStampe.PosteriIPlatno)
        {
            zelenoOd = 150;
            zutoOd = 100;
        }
        else if (grupa == GrupaStampe.BaneriICerade)
        {
            zelenoOd = 100;
            zutoOd = 50;
        }
        else
        {
            // Bilbord
            zelenoOd = 50;
            zutoOd = 30;
        }

        if (ppi >= zelenoOd)
        {
            return NivoProvere.Zeleno;
        }

        if (ppi >= zutoOd)
        {
            return NivoProvere.Zuto;
        }

        return NivoProvere.Crveno;
    }

    // Da li slika ima isti oblik kao naručena mera (razlika do 3%). Orijentacija nije bitna.
    public static bool IstiOblik(int sirinaPx, int visinaPx, int sirinaMm, int visinaMm)
    {
        // Oblik = duža strana ÷ kraća. (decimal) je tu da deljenje ne odbaci ostatak.
        decimal oblikSlike = (decimal)Math.Max(sirinaPx, visinaPx) / Math.Min(sirinaPx, visinaPx);
        decimal oblikMere = (decimal)Math.Max(sirinaMm, visinaMm) / Math.Min(sirinaMm, visinaMm);

        // Veći ÷ manji − 1: za iste oblike daje 0, a za 3% razlike daje 0,03.
        decimal razlika = Math.Max(oblikSlike, oblikMere) / Math.Min(oblikSlike, oblikMere) - 1;

        return razlika <= 0.03m;
    }

    // Dve mere u koje slika staje cela: prva zadržava dužu stranu porudžbine, druga kraću.
    public static List<Mera> PredloziMere(int sirinaPx, int visinaPx, int sirinaCm, int visinaCm)
    {
        decimal oblikSlike = (decimal)Math.Max(sirinaPx, visinaPx) / Math.Min(sirinaPx, visinaPx);

        int duza = Math.Max(sirinaCm, visinaCm);
        int kraca = Math.Min(sirinaCm, visinaCm);

        // Zadržavamo dužu stranu, pa delimo. Zadržavamo kraću, pa množimo.
        int novaKraca = (int)Math.Round(duza / oblikSlike, MidpointRounding.AwayFromZero);
        int novaDuza = (int)Math.Round(kraca * oblikSlike, MidpointRounding.AwayFromZero);

        // Predlozi ostaju okrenuti kao porudžbina.
        bool polozena = sirinaCm >= visinaCm;

        if (polozena)
        {
            return new List<Mera>
            {
                new Mera { SirinaCm = duza, VisinaCm = novaKraca },
                new Mera { SirinaCm = novaDuza, VisinaCm = kraca }
            };
        }

        return new List<Mera>
        {
            new Mera { SirinaCm = novaKraca, VisinaCm = duza },
            new Mera { SirinaCm = kraca, VisinaCm = novaDuza }
        };
    }

    // Boja semafora za stranu PDF-a, samo za proizvode sa prepustom (vizitke i flajeri).
    // sirinaMm i visinaMm su gotov (obrezan) format, a prepustMm je višak sa jedne strane.
    public static NivoProvere OceniStranuPdf(
        double sirinaStrane, double visinaStrane, int sirinaMm, int visinaMm, double prepustMm)
    {
        // Prepust postoji sa obe strane, zato puta 2.
        double sirinaSaPrepustom = sirinaMm + 2 * prepustMm;
        double visinaSaPrepustom = visinaMm + 2 * prepustMm;

        if (IstaVelicina(sirinaStrane, visinaStrane, sirinaSaPrepustom, visinaSaPrepustom))
        {
            return NivoProvere.Zeleno;
        }

        // Gotov format, znači da je prepust zaboravljen.
        if (IstaVelicina(sirinaStrane, visinaStrane, sirinaMm, visinaMm))
        {
            return NivoProvere.Zuto;
        }

        // Pogrešna veličina, ali isti oblik, pa fajl može da se smanji ili uveća.
        // IstiOblik poredi samo odnos strana, pa mu umesto piksela smemo dati milimetre.
        bool istiOblik = IstiOblik(
            (int)Math.Round(sirinaStrane),
            (int)Math.Round(visinaStrane),
            (int)Math.Round(sirinaSaPrepustom),
            (int)Math.Round(visinaSaPrepustom));

        if (istiOblik)
        {
            return NivoProvere.Zuto;
        }

        return NivoProvere.Crveno;
    }

    // Boje nikad ne blokiraju porudžbinu, zato ovde nema crvenog.
    public static OcenaBoja OceniBoje(ProstorBoja boje)
    {
        if (boje == ProstorBoja.Rgb)
        {
            return new OcenaBoja
            {
                Nivo = NivoProvere.Zeleno,
                Upozorenje = "Boje u štampi mogu da izgledaju malo drugačije nego na ekranu."
            };
        }

        if (boje == ProstorBoja.Drugo)
        {
            return new OcenaBoja
            {
                Nivo = NivoProvere.Zuto,
                Upozorenje = "Nismo sigurni kako će boje ispasti u štampi."
            };
        }

        // CMYK i siva skala
        return new OcenaBoja { Nivo = NivoProvere.Zeleno };
    }

    // Da li strana ima tu veličinu, uz toleranciju od 1 mm. Orijentacija nije bitna.
    private static bool IstaVelicina(double sirinaStrane, double visinaStrane, double sirina, double visina)
    {
        // Duža strana se poredi sa dužom, a kraća sa kraćom.
        double razlikaDuze = Math.Abs(Math.Max(sirinaStrane, visinaStrane) - Math.Max(sirina, visina));
        double razlikaKrace = Math.Abs(Math.Min(sirinaStrane, visinaStrane) - Math.Min(sirina, visina));

        return razlikaDuze <= 1 && razlikaKrace <= 1;
    }

    // Da li su prvi bajtovi fajla isti kao potpis.
    private static bool PocinjeSa(byte[] pocetakFajla, byte[] potpis)
    {
        // Bez ove provere bi kratak fajl izazvao grešku, jer bismo čitali bajt koji ne postoji.
        if (pocetakFajla.Length < potpis.Length)
        {
            return false;
        }

        for (int i = 0; i < potpis.Length; i++)
        {
            if (pocetakFajla[i] != potpis[i])
            {
                return false;
            }
        }

        return true;
    }
}
