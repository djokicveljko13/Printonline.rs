namespace PrintOnline.Api.Dtos;

// Jedan dodatak proizvoda, onako kako ga šaljemo frontendu.
public class DodatakDto
{
    public int Id { get; set; }

    public string Naziv { get; set; } = "";

    // Npr. 20 znači +20%.
    public decimal ProcenatPovecanja { get; set; }
}
