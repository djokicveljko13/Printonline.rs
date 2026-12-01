using PrintOnline.Api.Models;

namespace PrintOnline.Api.Dtos;

// Ono što API šalje frontendu za jednu karticu proizvoda u listi.
// Nije isto što i Proizvod iz baze: ovde su samo polja koja kartica prikazuje.
public class ProizvodListaDto
{
    public string Slug { get; set; } = "";

    public string Naziv { get; set; } = "";

    public string KratakOpis { get; set; } = "";

    public NacinObracuna NacinObracuna { get; set; }

    // Početna cena ("od ..."). Prazno (null) ako proizvod još nema cenu.
    // Po komadu: cena najmanjeg tiraža. Po m²: cena jednog kvadrata.
    public decimal? CenaOd { get; set; }

    // Samo po komadu: za koliko komada važi CenaOd (npr. 100).
    // Po m² je prazno (null), jer je cena po kvadratu.
    public int? ZaKolicinu { get; set; }
}
