namespace PrintOnline.Api.Files;

// Ako je Greska null, PDF je pročitan i Strane su popunjene.
public class PodaciPdf
{
    public string? Greska { get; set; }
    public List<StranaPdf> Strane { get; set; } = new();
}
