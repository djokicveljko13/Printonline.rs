namespace PrintOnline.Api.Models;

// Jedan red u tabeli CenovniRazredi: jedan tiraž proizvoda po komadu i njegova cena.
// Primer: vizit karte, 100 kom, 1.800 RSD.
public class CenovniRazred
{
    public int Id { get; set; }

    // Kolona u tabeli: broj proizvoda (strani ključ).
    public int ProizvodId { get; set; }

    // Nije kolona: ceo proizvod, koji EF Core popuni kad ga zatražimo.
    public Proizvod? Proizvod { get; set; }

    // Npr. 100, 250, 500. Isti proizvod ne sme dva puta da ima istu količinu.
    public int Kolicina { get; set; }

    // Cena za ceo tiraž, ne po komadu. Novac je uvek decimal.
    public decimal Cena { get; set; }
}
