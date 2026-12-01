using PrintOnline.Api.Models;

namespace PrintOnline.Api.Dtos;

// Ono što API šalje za stranicu jednog proizvoda.
public class ProizvodDetaljiDto
{
    public string Slug { get; set; } = "";

    public string Naziv { get; set; } = "";

    public string Opis { get; set; } = "";

    public string KratakOpis { get; set; } = "";

    public NacinObracuna NacinObracuna { get; set; }

    // Samo za proizvode po m², inače null.
    public decimal? CenaPoKvadratu { get; set; }

    // Samo za proizvode po komadu, od najmanjeg tiraža ka najvećem.
    // Kod proizvoda po m² je prazna lista.
    public List<CenovniRazredDto> CenovniRazredi { get; set; } = new();

    // Dodaci koje kupac može da uključi. Ako proizvod nema dodataka, lista je prazna.
    public List<DodatakDto> Dodaci { get; set; } = new();
}
