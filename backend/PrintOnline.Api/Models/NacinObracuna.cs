namespace PrintOnline.Api.Models;

// Kako se računa cena proizvoda.
public enum NacinObracuna
{
    // Cena za ceo tiraž iz tabele CenovniRazredi (vizit karte, flajeri...).
    PoKomadu,

    // Površina u m² puta CenaPoKvadratu (folije, cirade, platna...).
    PoKvadratu
}
