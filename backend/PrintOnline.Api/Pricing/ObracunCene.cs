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

    // Pretvara ID-jeve dodataka koje je kupac izabrao u procente iz baze.
    // Procenti se uvek čitaju iz dodataka ovog proizvoda, nikad iz zahteva.
    public static RezultatDodataka ProcentiDodataka(List<Dodatak> dodaciProizvoda, List<int> izabraniIds)
    {
        var procenti = new List<decimal>();
        var vecVidjeniIds = new List<int>();

        foreach (var izabraniId in izabraniIds)
        {
            // Isti ID dva puta bi sabrao isti procenat dva puta, pa to odbijamo.
            if (vecVidjeniIds.Contains(izabraniId))
            {
                return new RezultatDodataka { Greska = "Isti dodatak je izabran dva puta." };
            }

            vecVidjeniIds.Add(izabraniId);

            Dodatak? nadjenDodatak = null;
            foreach (var dodatak in dodaciProizvoda)
            {
                if (dodatak.Id == izabraniId)
                {
                    nadjenDodatak = dodatak;
                    break;
                }
            }

            if (nadjenDodatak == null)
            {
                return new RezultatDodataka { Greska = "Izabrani dodatak ne postoji za ovaj proizvod." };
            }

            procenti.Add(nadjenDodatak.ProcenatPovecanja);
        }

        return new RezultatDodataka { Procenti = procenti };
    }
}
