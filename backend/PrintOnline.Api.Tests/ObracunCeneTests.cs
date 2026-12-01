using PrintOnline.Api.Models;
using PrintOnline.Api.Pricing;

namespace PrintOnline.Api.Tests;

public class ObracunCeneTests
{
    private static List<CenovniRazred> NapraviRazrede()
    {
        return new List<CenovniRazred>
        {
            new CenovniRazred { Kolicina = 100, Cena = 1800m },
            new CenovniRazred { Kolicina = 250, Cena = 2900m }
        };
    }

    [Fact]
    public void ZaKomad_PostojeciTiraz_VracaCenuTiraza()
    {
        var rezultat = ObracunCene.ZaKomad(NapraviRazrede(), 250, new List<decimal>());

        Assert.Equal(2900m, rezultat.Cena);
        Assert.Null(rezultat.Greska);
    }

    [Fact]
    public void ZaKomad_TirazKojiNePostoji_VracaGresku()
    {
        var rezultat = ObracunCene.ZaKomad(NapraviRazrede(), 300, new List<decimal>());

        Assert.Null(rezultat.Cena);
        Assert.False(string.IsNullOrWhiteSpace(rezultat.Greska));
    }

    [Fact]
    public void ZaKomad_JedanDodatak_PovecavaCenuZaProcenat()
    {
        var rezultat = ObracunCene.ZaKomad(NapraviRazrede(), 250, new List<decimal> { 30m });

        Assert.Equal(3770m, rezultat.Cena);
    }

    [Fact]
    public void ZaKomad_DvaDodatka_ProcentiSeSabiraju()
    {
        // 30% + 20% = 50%, pa 2900 x 1,5 = 4350. Ako bi se množili (1,3 x 1,2) ispalo bi 4524.
        var rezultat = ObracunCene.ZaKomad(NapraviRazrede(), 250, new List<decimal> { 30m, 20m });

        Assert.Equal(4350m, rezultat.Cena);
    }

    [Fact]
    public void ZaKomad_PolaDinara_ZaokruzujeSeNavise()
    {
        // 4215 x 1,10 = 4636,5. Pola dinara ide naviše, na 4637.
        // Bankarsko zaokruživanje (ToEven) bi dalo 4636.
        var razredi = new List<CenovniRazred>
        {
            new CenovniRazred { Kolicina = 500, Cena = 4215m }
        };

        var rezultat = ObracunCene.ZaKomad(razredi, 500, new List<decimal> { 10m });

        Assert.Equal(4637m, rezultat.Cena);
    }

    [Fact]
    public void ZaKvadrat_ObicnaPovrsina_VracaCenuPovrsine()
    {
        var rezultat = ObracunCene.ZaKvadrat(1600m, 200, 100, new List<decimal>());

        Assert.Equal(3200m, rezultat.Cena);
        Assert.Null(rezultat.Greska);
    }

    [Fact]
    public void ZaKvadrat_ManjaOdJedanKvadrat_RacunaSeNajmanjeJedanKvadrat()
    {
        var rezultat = ObracunCene.ZaKvadrat(1600m, 50, 50, new List<decimal>());

        Assert.Equal(1600m, rezultat.Cena);
    }

    [Fact]
    public void ZaKvadrat_PovrsinaSaDecimalama_NeZaokruzujePovrsinu()
    {
        var rezultat = ObracunCene.ZaKvadrat(1300m, 150, 110, new List<decimal>());

        Assert.Equal(2145m, rezultat.Cena);
    }

    [Fact]
    public void ZaKvadrat_PolaDinara_ZaokruzujeSeNavise()
    {
        // 85 x 130 cm = 1,105 m2, pa 1300 x 1,105 = 1436,5. Pola dinara ide naviše, na 1437.
        // Bankarsko zaokruživanje (podrazumevano u C#) bi dalo 1436.
        var rezultat = ObracunCene.ZaKvadrat(1300m, 85, 130, new List<decimal>());

        Assert.Equal(1437m, rezultat.Cena);
    }

    [Fact]
    public void ZaKvadrat_SaDodatkom_ZaokruzujeSamoNaKraju()
    {
        // 1436,5 x 1,10 = 1580,15, što se zaokružuje na 1580.
        // Da se usput zaokruži na 1437, pa pomnoži sa 1,10, ispalo bi 1580,7, tj. 1581.
        var rezultat = ObracunCene.ZaKvadrat(1300m, 85, 130, new List<decimal> { 10m });

        Assert.Equal(1580m, rezultat.Cena);
    }

    [Theory]
    [InlineData(0, 100)]
    [InlineData(100, 0)]
    [InlineData(-10, 100)]
    public void ZaKvadrat_NevalidneDimenzije_VracaGresku(int sirinaCm, int visinaCm)
    {
        var rezultat = ObracunCene.ZaKvadrat(1600m, sirinaCm, visinaCm, new List<decimal>());

        Assert.Null(rezultat.Cena);
        Assert.False(string.IsNullOrWhiteSpace(rezultat.Greska));
    }

    [Fact]
    public void ZaKvadrat_BezCenePoKvadratu_VracaGresku()
    {
        var rezultat = ObracunCene.ZaKvadrat(null, 100, 100, new List<decimal>());

        Assert.Null(rezultat.Cena);
        Assert.False(string.IsNullOrWhiteSpace(rezultat.Greska));
    }

    [Fact]
    public void ZaKvadrat_OgromnaPovrsina_NePrelaziGranicuInta()
    {
        // 50.000 x 50.000 cm = 2,5 milijardi cm², više nego što int može da čuva (~2,1 milijardu).
        // Ako se množi kao int, broj postane negativan i cena ispadne 1.300 umesto 325.000.000.
        var rezultat = ObracunCene.ZaKvadrat(1300m, 50000, 50000, new List<decimal>());

        Assert.Equal(325000000m, rezultat.Cena);
    }

    // Dodaci jednog proizvoda, kao da su učitani iz baze.
    private static List<Dodatak> NapraviDodatke()
    {
        return new List<Dodatak>
        {
            new Dodatak { Id = 1, Naziv = "Plastifikacija", ProcenatPovecanja = 30m },
            new Dodatak { Id = 2, Naziv = "Zaobljeni uglovi", ProcenatPovecanja = 20m }
        };
    }

    [Fact]
    public void ProcentiDodataka_NistaIzabrano_VracaPraznuListu()
    {
        var rezultat = ObracunCene.ProcentiDodataka(NapraviDodatke(), new List<int>());

        Assert.Empty(rezultat.Procenti);
        Assert.Null(rezultat.Greska);
    }

    [Fact]
    public void ProcentiDodataka_JedanDodatak_VracaNjegovProcenat()
    {
        var rezultat = ObracunCene.ProcentiDodataka(NapraviDodatke(), new List<int> { 1 });

        Assert.Equal(new List<decimal> { 30m }, rezultat.Procenti);
        Assert.Null(rezultat.Greska);
    }

    [Fact]
    public void ProcentiDodataka_DvaDodatka_VracaObaProcenta()
    {
        var rezultat = ObracunCene.ProcentiDodataka(NapraviDodatke(), new List<int> { 1, 2 });

        Assert.Equal(new List<decimal> { 30m, 20m }, rezultat.Procenti);
        Assert.Null(rezultat.Greska);
    }

    [Fact]
    public void ProcentiDodataka_DodatakDrugogProizvoda_VracaGresku()
    {
        // Id 99 nije dodatak ovog proizvoda (npr. neko je ručno promenio adresu).
        var rezultat = ObracunCene.ProcentiDodataka(NapraviDodatke(), new List<int> { 99 });

        Assert.False(string.IsNullOrWhiteSpace(rezultat.Greska));
    }

    [Fact]
    public void ProcentiDodataka_IstiDodatakDvaPuta_VracaGresku()
    {
        // Bez ove provere bi se 30% sabralo dva puta i kupac bi platio +60%.
        var rezultat = ObracunCene.ProcentiDodataka(NapraviDodatke(), new List<int> { 1, 1 });

        Assert.False(string.IsNullOrWhiteSpace(rezultat.Greska));
    }
}
