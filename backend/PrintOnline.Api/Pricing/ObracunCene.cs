using PrintOnline.Api.Models;

namespace PrintOnline.Api.Pricing;

public static class ObracunCene
{
    // Cena po komadu: nalazi razred sa tačno traženom količinom i dodaje procente dodataka.
    public static RezultatObracuna ZaKomad(List<CenovniRazred> razredi, int kolicina, List<decimal> procentiDodataka)
    {
        CenovniRazred? nadjenRazred = null;
        foreach (var razred in razredi)
        {
            if (razred.Kolicina == kolicina)
            {
                nadjenRazred = razred;
                break;
            }
        }

        if (nadjenRazred == null)
        {
            return new RezultatObracuna { Greska = $"Za ovaj proizvod ne postoji tiraž od {kolicina} kom." };
        }

        decimal zbirProcenata = 0m;
        foreach (var procenat in procentiDodataka)
        {
            zbirProcenata += procenat;
        }

        decimal cenaBezZaokruzivanja = nadjenRazred.Cena * (1 + zbirProcenata / 100);

        // AwayFromZero jer podrazumevano C# zaokruživanje je bankarsko (0,5 ide ka parnom broju),
        // a kupcu i štampariji treba obično zaokruživanje: 1436,5 postaje 1437.
        decimal konacnaCena = Math.Round(cenaBezZaokruzivanja, 0, MidpointRounding.AwayFromZero);

        return new RezultatObracuna { Cena = konacnaCena };
    }

    // Cena po kvadratu: površina iz dimenzija u cm (najmanje 1 m²) puta cena po m², plus procenti dodataka.
    public static RezultatObracuna ZaKvadrat(decimal? cenaPoKvadratu, int sirinaCm, int visinaCm, List<decimal> procentiDodataka)
    {
        if (cenaPoKvadratu == null)
        {
            return new RezultatObracuna { Greska = "Cena po m² za ovaj proizvod nije uneta." };
        }

        if (sirinaCm <= 0 || visinaCm <= 0)
        {
            return new RezultatObracuna { Greska = "Širina i visina moraju biti veće od nule." };
        }

        // Prvi činilac je decimal, pa se i množenje i deljenje rade kao decimal (bez prekoračenja int-a).
        decimal povrsina = (decimal)sirinaCm * visinaCm / 10000m;

        if (povrsina < 1)
        {
            povrsina = 1;
        }

        decimal zbirProcenata = 0m;
        foreach (var procenat in procentiDodataka)
        {
            zbirProcenata += procenat;
        }

        decimal cenaBezZaokruzivanja = povrsina * cenaPoKvadratu.Value * (1 + zbirProcenata / 100);

        // AwayFromZero jer podrazumevano C# zaokruživanje je bankarsko (0,5 ide ka parnom broju),
        // a kupcu i štampariji treba obično zaokruživanje: 1436,5 postaje 1437.
        decimal konacnaCena = Math.Round(cenaBezZaokruzivanja, 0, MidpointRounding.AwayFromZero);

        return new RezultatObracuna { Cena = konacnaCena };
    }
}
