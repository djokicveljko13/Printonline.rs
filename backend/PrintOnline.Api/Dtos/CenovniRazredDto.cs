namespace PrintOnline.Api.Dtos;

// Jedan tiraž proizvoda po komadu, onako kako ga šaljemo frontendu.
public class CenovniRazredDto
{
    public int Kolicina { get; set; }

    // Cena za ceo tiraž, ne po komadu.
    public decimal Cena { get; set; }
}
