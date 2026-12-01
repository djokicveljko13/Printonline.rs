namespace PrintOnline.Api.Models;

// Jedan red u tabeli Kategorije.
// Na sajtu se kategorije za sada ne prikazuju, ali svaki proizvod pripada jednoj.
public class Kategorija
{
    public int Id { get; set; }

    public string Naziv { get; set; } = "";

    // Deo adrese, npr. "pvc-folije". Jedinstven (podešeno u AppDbContext).
    public string Slug { get; set; } = "";

    public int RedosledPrikaza { get; set; }

    // Svi proizvodi u ovoj kategoriji. Ovo nije kolona u tabeli,
    // nego veza: EF Core ih pronalazi preko Proizvod.KategorijaId.
    public List<Proizvod> Proizvodi { get; set; } = new();
}
