namespace PrintOnline.Api.Files;

// Boja semafora i poruka za kupca. Upozorenje je null kad nema šta da se kaže.
public class OcenaBoja
{
    public NivoProvere Nivo { get; set; }
    public string? Upozorenje { get; set; }
}
