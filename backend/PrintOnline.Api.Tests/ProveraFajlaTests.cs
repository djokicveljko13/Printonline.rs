using System.Text;
using PrintOnline.Api.Files;

namespace PrintOnline.Api.Tests;

public class ProveraFajlaTests
{
    [Fact]
    public void PrepoznajFormat_JpgPotpis_VracaJpg()
    {
        var pocetakFajla = new byte[] { 0xFF, 0xD8, 0xFF, 0xE0 };

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Equal(DozvoljeniFormat.Jpg, format);
    }

    [Fact]
    public void PrepoznajFormat_PngPotpis_VracaPng()
    {
        var pocetakFajla = new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A };

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Equal(DozvoljeniFormat.Png, format);
    }

    // TIFF ima dva ispravna početka: "II" i "MM" (dva načina na koja se zapisuju brojevi).
    [Fact]
    public void PrepoznajFormat_TiffPotpisII_VracaTiff()
    {
        var pocetakFajla = new byte[] { 0x49, 0x49, 0x2A, 0x00 };

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Equal(DozvoljeniFormat.Tiff, format);
    }

    [Fact]
    public void PrepoznajFormat_TiffPotpisMM_VracaTiff()
    {
        var pocetakFajla = new byte[] { 0x4D, 0x4D, 0x00, 0x2A };

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Equal(DozvoljeniFormat.Tiff, format);
    }

    [Fact]
    public void PrepoznajFormat_PsdPotpis_VracaPsd()
    {
        var pocetakFajla = Encoding.ASCII.GetBytes("8BPS");

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Equal(DozvoljeniFormat.Psd, format);
    }

    // Isti početak ima i AI sačuvan sa "Create PDF Compatible File".
    [Fact]
    public void PrepoznajFormat_PdfPotpis_VracaPdf()
    {
        var pocetakFajla = Encoding.ASCII.GetBytes("%PDF-1.7");

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Equal(DozvoljeniFormat.Pdf, format);
    }

    // Program (.exe) počinje sa "MZ". Ime fajla ne gledamo, pa ne pomaže ni ako se zove slika.jpg.
    [Fact]
    public void PrepoznajFormat_ExeFajl_VracaNull()
    {
        var pocetakFajla = Encoding.ASCII.GetBytes("MZ......");

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Null(format);
    }

    // Ovako počinju EPS i stari AI bez PDF dela, a njih ne primamo.
    [Fact]
    public void PrepoznajFormat_EpsFajl_VracaNull()
    {
        var pocetakFajla = Encoding.ASCII.GetBytes("%!PS-Adobe-3.0");

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Null(format);
    }

    // Fajl kraći od potpisa ne sme da obori program.
    [Fact]
    public void PrepoznajFormat_PrekratakFajl_VracaNull()
    {
        var pocetakFajla = new byte[] { 0xFF, 0xD8 };

        var format = ProveraFajla.PrepoznajFormat(pocetakFajla);

        Assert.Null(format);
    }

    // ProveriVelicinu vraća null ako je veličina u redu, a inače poruku za kupca.
    [Fact]
    public void ProveriVelicinu_PrazanFajl_VracaGresku()
    {
        var greska = ProveraFajla.ProveriVelicinu(0);

        Assert.False(string.IsNullOrWhiteSpace(greska));
    }

    [Fact]
    public void ProveriVelicinu_Tacno200MB_NemaGreske()
    {
        // 1 MB = 1024 x 1024 bajtova.
        long velicina = 200 * 1024 * 1024;

        var greska = ProveraFajla.ProveriVelicinu(velicina);

        Assert.Null(greska);
    }

    [Fact]
    public void ProveriVelicinu_JedanBajtPreko200MB_VracaGresku()
    {
        long velicina = 200 * 1024 * 1024 + 1;

        var greska = ProveraFajla.ProveriVelicinu(velicina);

        Assert.False(string.IsNullOrWhiteSpace(greska));
    }

    [Theory]
    [InlineData(1000, 500, 51)] // poster širok 50 cm: tačno je 50,8
    [InlineData(1098, 93, 300)] // vizitka iz šablona: tačno je 299,88
    public void IzracunajPpi_VracaZaokruzenPpi(int pikseli, int milimetri, int ocekivaniPpi)
    {
        var ppi = ProveraFajla.IzracunajPpi(pikseli, milimetri);

        Assert.Equal(ocekivaniPpi, ppi);
    }

    // Za svaku grupu proveravamo brojeve tačno na granicama.
    [Theory]
    [InlineData(GrupaStampe.SitnaStampa, 300, NivoProvere.Zeleno)]
    [InlineData(GrupaStampe.SitnaStampa, 299, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.SitnaStampa, 150, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.SitnaStampa, 149, NivoProvere.Crveno)]
    [InlineData(GrupaStampe.PosteriIPlatno, 150, NivoProvere.Zeleno)]
    [InlineData(GrupaStampe.PosteriIPlatno, 149, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.PosteriIPlatno, 100, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.PosteriIPlatno, 99, NivoProvere.Crveno)]
    [InlineData(GrupaStampe.BaneriICerade, 100, NivoProvere.Zeleno)]
    [InlineData(GrupaStampe.BaneriICerade, 99, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.BaneriICerade, 50, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.BaneriICerade, 49, NivoProvere.Crveno)]
    [InlineData(GrupaStampe.Bilbord, 50, NivoProvere.Zeleno)]
    [InlineData(GrupaStampe.Bilbord, 49, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.Bilbord, 30, NivoProvere.Zuto)]
    [InlineData(GrupaStampe.Bilbord, 29, NivoProvere.Crveno)]
    public void OceniRezoluciju_VracaBojuPremaGrupi(GrupaStampe grupa, int ppi, NivoProvere ocekivaniNivo)
    {
        var nivo = ProveraFajla.OceniRezoluciju(ppi, grupa);

        Assert.Equal(ocekivaniNivo, nivo);
    }

    // Redom: slika u pikselima, pa naručena mera u milimetrima.
    [Theory]
    [InlineData(4032, 3024, 800, 600, true)]  // fotografija sa telefona, isti oblik
    [InlineData(4032, 3024, 900, 680, true)]  // razlika oko 0,7%
    [InlineData(4032, 3024, 900, 600, false)] // razlika oko 11%
    [InlineData(3024, 4032, 800, 600, true)]  // uspravna slika za položenu meru
    [InlineData(1030, 1000, 500, 500, true)]  // tačno 3%
    [InlineData(1031, 1000, 500, 500, false)] // malo preko 3%
    public void IstiOblik_PoredjenjeSaNarucenomMerom(int sirinaPx, int visinaPx, int sirinaMm, int visinaMm, bool ocekivano)
    {
        var rezultat = ProveraFajla.IstiOblik(sirinaPx, visinaPx, sirinaMm, visinaMm);

        Assert.Equal(ocekivano, rezultat);
    }

    // Naručena je vizitka 90 x 50 mm sa prepustom 1,5 mm. Brojevi su širina i visina strane PDF-a u mm.
    [Theory]
    [InlineData(93, 53, NivoProvere.Zeleno)]     // ispravan fajl sa prepustom
    [InlineData(93.2, 52.9, NivoProvere.Zeleno)] // malo odstupanje prolazi
    [InlineData(94, 54, NivoProvere.Zeleno)]     // tačno na granici tolerancije
    [InlineData(53, 93, NivoProvere.Zeleno)]     // uspravno ili položeno nije bitno
    [InlineData(90, 50, NivoProvere.Zuto)]       // nema prepust
    [InlineData(90.4, 50.2, NivoProvere.Zuto)]   // nema prepust, uz malo odstupanje
    [InlineData(186, 106, NivoProvere.Zuto)]     // pogrešna veličina, ali isti oblik
    [InlineData(210, 297, NivoProvere.Crveno)]   // A4, pogrešan fajl
    public void OceniStranuPdf_Vizitka_VracaBoju(double sirinaStrane, double visinaStrane, NivoProvere ocekivaniNivo)
    {
        var nivo = ProveraFajla.OceniStranuPdf(sirinaStrane, visinaStrane, 90, 50, 1.5);

        Assert.Equal(ocekivaniNivo, nivo);
    }

    // Poruke proveravamo od reči do reči, jer ih kupac čita.
    [Theory]
    [InlineData(ProstorBoja.Cmyk, NivoProvere.Zeleno, null)]
    [InlineData(ProstorBoja.Rgb, NivoProvere.Zeleno, "Boje u štampi mogu da izgledaju malo drugačije nego na ekranu.")]
    [InlineData(ProstorBoja.SivaSkala, NivoProvere.Zeleno, null)]
    [InlineData(ProstorBoja.Drugo, NivoProvere.Zuto, "Nismo sigurni kako će boje ispasti u štampi.")]
    public void OceniBoje_VracaNivoIUpozorenje(ProstorBoja boje, NivoProvere ocekivaniNivo, string? ocekivanoUpozorenje)
    {
        var ocena = ProveraFajla.OceniBoje(boje);

        Assert.Equal(ocekivaniNivo, ocena.Nivo);
        Assert.Equal(ocekivanoUpozorenje, ocena.Upozorenje);
    }

    // Redom: slika u pikselima, naručena mera u cm, prvi predlog, drugi predlog (širina pa visina).
    [Theory]
    [InlineData(4032, 3024, 90, 60, 90, 68, 80, 60)]     // običan slučaj
    [InlineData(4032, 3024, 120, 80, 120, 90, 107, 80)]  // 106,7 se zaokružuje na 107
    [InlineData(4032, 3024, 60, 90, 68, 90, 60, 80)]     // uspravna porudžbina ostaje uspravna
    [InlineData(3000, 3000, 100, 70, 100, 100, 70, 70)]  // kvadratna slika
    [InlineData(4000, 2000, 90, 60, 90, 45, 120, 60)]    // slika izduženija od porudžbine
    public void PredloziMere_VracaDveMere(
        int sirinaPx, int visinaPx, int sirinaCm, int visinaCm,
        int prvaSirina, int prvaVisina, int drugaSirina, int drugaVisina)
    {
        var predlozi = ProveraFajla.PredloziMere(sirinaPx, visinaPx, sirinaCm, visinaCm);

        Assert.Equal(2, predlozi.Count);

        Assert.Equal(prvaSirina, predlozi[0].SirinaCm);
        Assert.Equal(prvaVisina, predlozi[0].VisinaCm);

        Assert.Equal(drugaSirina, predlozi[1].SirinaCm);
        Assert.Equal(drugaVisina, predlozi[1].VisinaCm);
    }
}
