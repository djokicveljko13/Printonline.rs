namespace PrintOnline.Api.Models;

// Jedan red u tabeli Dodaci: jedan dodatak koji kupac može da uključi uz proizvod.
// Primer: vizit karte, plastifikacija, +20%.
public class Dodatak
{
    public int Id { get; set; }

    // Kolona u tabeli: broj proizvoda (strani ključ).
    public int ProizvodId { get; set; }

    // Nije kolona: ceo proizvod, koji EF Core popuni kad ga zatražimo.
    public Proizvod? Proizvod { get; set; }

    // Npr. "Plastifikacija". Isti proizvod ne sme dva puta da ima dodatak istog naziva.
    public string Naziv { get; set; } = "";

    // Npr. 30 znači +30%. Procenti izabranih dodataka se sabiraju.
    public decimal ProcenatPovecanja { get; set; }
}
