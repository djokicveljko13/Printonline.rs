namespace PrintOnline.Api.Pricing;

// Rezultat provere izabranih dodataka: ili Procenti (kad je sve u redu), ili Greska (poruka za kupca).
public class RezultatDodataka
{
    public List<decimal> Procenti { get; set; } = new();
    public string? Greska { get; set; }
}
