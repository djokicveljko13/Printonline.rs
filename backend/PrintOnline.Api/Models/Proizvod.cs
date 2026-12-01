namespace PrintOnline.Api.Models;

// Jedan red u tabeli Proizvodi. Svaki materijal je poseban proizvod
// (npr. PVC folija sjaj i PVC folija mat su dva reda).
public class Proizvod
{
    public int Id { get; set; }

    // Kolona u tabeli: broj kategorije (strani ključ).
    public int KategorijaId { get; set; }

    // Nije kolona: cela kategorija, koju EF Core popuni kad je zatražimo.
    public Kategorija? Kategorija { get; set; }

    public string Naziv { get; set; } = "";

    // Deo adrese, npr. "pvc-folija-sjaj". Jedinstven (podešeno u AppDbContext).
    public string Slug { get; set; } = "";

    // Duži opis, za stranicu proizvoda.
    public string Opis { get; set; } = "";

    // Jedna rečenica "čemu služi", za karticu proizvoda i pretragu.
    public string KratakOpis { get; set; } = "";

    public NacinObracuna NacinObracuna { get; set; }

    // Samo za proizvode po kvadratu; kod proizvoda po komadu je prazno (null).
    public decimal? CenaPoKvadratu { get; set; }

    // Proizvodi se ne brišu, nego se isključe (false).
    public bool Aktivan { get; set; } = true;
    public int RedosledPrikaza { get; set; }

    // Samo za proizvode po komadu: tiraži i cene. Nije kolona, nego veza.
    public List<CenovniRazred> CenovniRazredi { get; set; } = new();

    // Dodaci koje kupac može da uključi uz ovaj proizvod (npr. plastifikacija). Nije kolona, nego veza.
    public List<Dodatak> Dodaci { get; set; } = new();
}
