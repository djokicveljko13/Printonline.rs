using Microsoft.EntityFrameworkCore;
using PrintOnline.Api.Models;

namespace PrintOnline.Api.Data;

// Veza između C# koda i baze. Preko nje čitamo i upisujemo podatke,
// a EF Core iz nje pravi migracije (tabele u bazi).
public class AppDbContext : DbContext
{
    // Podešavanja (koja baza, koja lozinka...) dolaze spolja, iz Program.cs.
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // Svaki DbSet je jedna tabela; ime svojstva je ime tabele.
    // Set<...>() daje tabelu iz baze (zato ne treba "= null!" ili set).
    public DbSet<Kategorija> Kategorije => Set<Kategorija>();
    public DbSet<Proizvod> Proizvodi => Set<Proizvod>();
    public DbSet<CenovniRazred> CenovniRazredi => Set<CenovniRazred>();
    public DbSet<Dodatak> Dodaci => Set<Dodatak>();

    // Pravila koja se ne vide iz samih klasa.
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Slug je deo adrese, pa dve kategorije ili dva proizvoda ne smeju imati isti.
        modelBuilder.Entity<Kategorija>().HasIndex(k => k.Slug).IsUnique();
        modelBuilder.Entity<Proizvod>().HasIndex(p => p.Slug).IsUnique();

        // Kategorija sa proizvodima ne može da se obriše (baza odbije brisanje).
        // Bez ovoga bi EF Core po podrazumevanom pravilu obrisao i sve njene proizvode.
        modelBuilder.Entity<Proizvod>()
            .HasOne(p => p.Kategorija)
            .WithMany(k => k.Proizvodi)
            .HasForeignKey(p => p.KategorijaId)
            .OnDelete(DeleteBehavior.Restrict);

        // Isti proizvod ne sme dva puta da ima istu količinu (npr. dva reda "100 kom").
        modelBuilder.Entity<CenovniRazred>().HasIndex(c => new { c.ProizvodId, c.Kolicina }).IsUnique();

        // Isti proizvod ne sme dva puta da ima dodatak istog naziva.
        modelBuilder.Entity<Dodatak>().HasIndex(d => new { d.ProizvodId, d.Naziv }).IsUnique();

        // U bazi se čuva tekst "PoKomadu" ili "PoKvadratu", a ne broj 0 ili 1,
        // da se u pgAdmin-u i u SQL skriptama odmah vidi šta znači.
        modelBuilder.Entity<Proizvod>().Property(p => p.NacinObracuna).HasConversion<string>();
    }
}
