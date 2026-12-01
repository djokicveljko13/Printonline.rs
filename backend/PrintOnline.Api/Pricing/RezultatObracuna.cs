namespace PrintOnline.Api.Pricing;

// Rezultat obračuna: ili Cena (kad je sve u redu), ili Greska (poruka za kupca).
public class RezultatObracuna
{
    public decimal? Cena { get; set; }
    public string? Greska { get; set; }
}
