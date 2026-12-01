using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PrintOnline.Api.Data;
using PrintOnline.Api.Dtos;
using PrintOnline.Api.Models;
using PrintOnline.Api.Pricing;

namespace PrintOnline.Api.Controllers;

// Adresa ovog kontrolera je /api/proizvodi
[ApiController]
[Route("api/proizvodi")]
public class ProizvodiController : ControllerBase
{
    private readonly AppDbContext _db;

    // ASP.NET Core sam napravi AppDbContext i preda nam ga ovde
    // (to smo omogućili sa AddDbContext u Program.cs).
    public ProizvodiController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/proizvodi
    // Vraća sve aktivne proizvode, po ručno izabranom redosledu (kolona RedosledPrikaza).
    [HttpGet]
    public async Task<ActionResult<List<ProizvodListaDto>>> GetProizvodi()
    {
        // Uzimamo iz baze samo aktivne proizvode.
        // Include znači "povuci i cenovne razrede", da ih imamo za izračunavanje "cena od".
        var proizvodi = await _db.Proizvodi
            .Where(p => p.Aktivan)
            .Include(p => p.CenovniRazredi)
            .OrderBy(p => p.RedosledPrikaza)
            // Ako dva proizvoda imaju isti broj (npr. nov proizvod sa 0), između njih odlučuje naziv.
            .ThenBy(p => p.Naziv)
            .ToListAsync();

        // Svaki proizvod iz baze pretvaramo u DTO koji šaljemo frontendu.
        var rezultat = new List<ProizvodListaDto>();

        foreach (var proizvod in proizvodi)
        {
            var dto = new ProizvodListaDto
            {
                Slug = proizvod.Slug,
                Naziv = proizvod.Naziv,
                KratakOpis = proizvod.KratakOpis,
                NacinObracuna = proizvod.NacinObracuna
            };

            if (proizvod.NacinObracuna == NacinObracuna.PoKomadu)
            {
                // Tražimo razred sa najmanjom količinom (npr. 100 kom).
                // Ako proizvod nema nijedan razred, FirstOrDefault vraća null.
                var najmanjiRazred = proizvod.CenovniRazredi
                    .OrderBy(r => r.Kolicina)
                    .FirstOrDefault();

                if (najmanjiRazred != null)
                {
                    dto.CenaOd = najmanjiRazred.Cena;
                    dto.ZaKolicinu = najmanjiRazred.Kolicina;
                }
            }
            else
            {
                // Po kvadratu: cena je već u proizvodu, a količina se ne prikazuje.
                dto.CenaOd = proizvod.CenaPoKvadratu;
            }

            rezultat.Add(dto);
        }

        return rezultat;
    }

    // GET /api/proizvodi/vizit-karte
    // Vraća jedan aktivan proizvod sa opisom i svim cenama, ili 404 ako ga nema.
    [HttpGet("{slug}")]
    public async Task<ActionResult<ProizvodDetaljiDto>> GetProizvod(string slug)
    {
        var proizvod = await _db.Proizvodi
            .Include(p => p.CenovniRazredi)
            .Include(p => p.Dodaci)
            .FirstOrDefaultAsync(p => p.Slug == slug && p.Aktivan);

        // Nema takvog proizvoda ili je isključen: 404.
        if (proizvod == null)
        {
            return NotFound();
        }

        var dto = new ProizvodDetaljiDto
        {
            Slug = proizvod.Slug,
            Naziv = proizvod.Naziv,
            Opis = proizvod.Opis,
            KratakOpis = proizvod.KratakOpis,
            NacinObracuna = proizvod.NacinObracuna,
            CenaPoKvadratu = proizvod.CenaPoKvadratu
        };

        foreach (var razred in proizvod.CenovniRazredi.OrderBy(r => r.Kolicina))
        {
            dto.CenovniRazredi.Add(new CenovniRazredDto
            {
                Kolicina = razred.Kolicina,
                Cena = razred.Cena
            });
        }

        foreach (var dodatak in proizvod.Dodaci.OrderBy(d => d.Id))
        {
            dto.Dodaci.Add(new DodatakDto
            {
                Id = dodatak.Id,
                Naziv = dodatak.Naziv,
                ProcenatPovecanja = dodatak.ProcenatPovecanja
            });
        }

        return dto;
    }

    // GET /api/proizvodi/vizit-karte/cena?kolicina=250
    // GET /api/proizvodi/cerada/cena?sirinaCm=200&visinaCm=100
    // Vraća cenu za izabranu količinu (po komadu) ili mere (po m²).
    // Cenu računa ObracunCene; ovde samo proveravamo šta je stiglo i pozivamo obračun.
    // 404 ako proizvoda nema, 400 sa porukom ako parametri fale ili nisu dobri.
    [HttpGet("{slug}/cena")]
    public async Task<ActionResult<CenaDto>> GetCena(
        string slug,
        // int? jer je parametar koji nije poslat null; tako razlikujemo "nije poslato" od 0.
        [FromQuery] int? kolicina,
        [FromQuery] int? sirinaCm,
        [FromQuery] int? visinaCm,
        // Dodaci se šalju kao ?dodatak=1&dodatak=2; ako nijedan nije poslat, lista je prazna.
        [FromQuery] List<int> dodatak)
    {
        var proizvod = await _db.Proizvodi
            .Include(p => p.CenovniRazredi)
            .Include(p => p.Dodaci)
            .FirstOrDefaultAsync(p => p.Slug == slug && p.Aktivan);

        if (proizvod == null)
        {
            return NotFound();
        }

        var rezultatDodataka = ObracunCene.ProcentiDodataka(proizvod.Dodaci, dodatak);

        if (rezultatDodataka.Greska != null)
        {
            return BadRequest(new GreskaDto { Greska = rezultatDodataka.Greska });
        }

        var procentiDodataka = rezultatDodataka.Procenti;

        RezultatObracuna rezultat;

        if (proizvod.NacinObracuna == NacinObracuna.PoKomadu)
        {
            if (kolicina == null)
            {
                return BadRequest(new GreskaDto { Greska = "Izaberite količinu." });
            }

            rezultat = ObracunCene.ZaKomad(proizvod.CenovniRazredi, kolicina.Value, procentiDodataka);
        }
        else
        {
            if (sirinaCm == null || visinaCm == null)
            {
                return BadRequest(new GreskaDto { Greska = "Unesite širinu i visinu." });
            }

            rezultat = ObracunCene.ZaKvadrat(proizvod.CenaPoKvadratu, sirinaCm.Value, visinaCm.Value, procentiDodataka);
        }

        if (rezultat.Greska != null)
        {
            return BadRequest(new GreskaDto { Greska = rezultat.Greska });
        }

        return new CenaDto { Cena = rezultat.Cena!.Value };
    }
}
