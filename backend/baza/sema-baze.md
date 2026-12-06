# Šema baze PrintOnline

Tekstualna verzija šeme. Slika sa kutijama i strelicama je u [sema-baze.html](sema-baze.html).

Imena tabela i kolona su na srpskom, bez dijakritika. Svaka tabela ima `Id` kao primarni ključ (PK), a `FK` je strani ključ.

## Veze između tabela

```
KATALOG
Kategorije ──< Proizvodi ──< CenovniRazredi     (samo proizvodi po komadu)
                  │
                  ├──< Sirine                   (samo proizvodi po kvadratu)
                  ├──< Dodaci
                  └──< SlikeProizvoda

PORUDŽBINE
Porudzbine ──< StavkePorudzbine ──< IzabraniDodaci
                    │
                    └──< Fajlovi

Proizvodi ──< StavkePorudzbine   (stavka pamti ProizvodId)
```

`A ──< B` znači da jedan red u `A` ima više redova u `B`.

## Katalog

### Kategorije
Grupe proizvoda na sajtu (npr. „PVC folije“). Nazivi su podaci, pa se menjaju bez izmene koda. Svaki proizvod pripada jednoj kategoriji. Na sajtu se kategorije za sada ne prikazuju; vraćaju se kad stigne više proizvoda (odluka 21. 11. 2026).

| Kolona | Napomena |
|---|---|
| Id | PK |
| Naziv | |
| Slug | deo adrese, npr. `pvc-folije`; jedinstven |
| RedosledPrikaza | koja grupa ide prva u meniju |

### Proizvodi
Svaki materijal je poseban proizvod (PVC folija sjaj, PVC folija mat i perforirana folija su tri reda).

| Kolona | Napomena |
|---|---|
| Id | PK |
| KategorijaId | FK → Kategorije |
| Naziv | |
| Slug | jedinstven |
| Opis | duži opis, za stranicu proizvoda |
| KratakOpis | jedna rečenica „čemu služi“, za karticu proizvoda i pretragu |
| NacinObracuna | enum: `PoKomadu` / `PoKvadratu` |
| CenaPoKvadratu | `decimal`; prazno kod proizvoda po komadu |
| Aktivan | proizvodi se ne brišu, samo se isključuju |
| RedosledPrikaza | redosled na sajtu, manji broj ide pre; brojevi idu po 10, da nov proizvod stane između dva postojeća |

### CenovniRazredi
Samo za `PoKomadu`. Količine su fiksne, a cena je za ceo tiraž.

| Kolona | Napomena |
|---|---|
| Id | PK |
| ProizvodId | FK → Proizvodi |
| Kolicina | npr. 100, 250, 500; par (ProizvodId, Kolicina) mora biti jedinstven |
| Cena | `decimal`, cena za ceo tiraž |

### Sirine
Samo za `PoKvadratu`. Kupac bira širinu iz liste, a visinu unosi sam.

| Kolona | Napomena |
|---|---|
| Id | PK |
| ProizvodId | FK → Proizvodi |
| SirinaCm | npr. 127 |

### Dodaci
Šifarnik dodataka koje štamparija nudi za proizvod (npr. dvostrana štampa). Dodatak je kvačica, a procenti uključenih dodataka se sabiraju.

| Kolona | Napomena |
|---|---|
| Id | PK |
| ProizvodId | FK → Proizvodi |
| Naziv | par (ProizvodId, Naziv) mora biti jedinstven |
| ProcenatPovecanja | `decimal`, npr. 30 znači +30% |

Browser šalje samo ID izabranih dodataka; procenat se uvek čita iz ove tabele. ID koji ne pripada proizvodu ili isti ID poslat dva puta API odbija (`ObracunCene.ProcentiDodataka`, pokriveno testovima).

### SlikeProizvoda
Slike su javne. Fajl je na disku, a u bazi je samo putanja (ne ceo URL), da se promena adrese menja na jednom mestu.

| Kolona | Napomena |
|---|---|
| Id | PK |
| ProizvodId | FK → Proizvodi |
| Putanja | npr. `vizit-karte/slika-1.jpg` |
| AltTekst | opis slike |
| RedosledPrikaza | prva je glavna |

## Porudžbine

### Porudzbine
Zaglavlje porudžbine. Kupci nemaju naloge, pa su njihovi podaci kolone ovde.

| Kolona | Napomena |
|---|---|
| Id | PK |
| BrojPorudzbine | čitljiv broj, npr. 2026-0001 |
| DatumKreiranja | |
| Status | enum; tačnu listu statusa tek dogovaramo |
| NacinPlacanja | enum: `Pouzecem` / `Predracun` |
| Ime, Email, Telefon, Adresa, Grad, PostanskiBroj | podaci kupca |
| NazivFirme, PIB | prazno za fizička lica |
| Napomena | |
| UkupnaCena | `decimal`; računa server |

### StavkePorudzbine
Jedna stavka je jedan proizvod u porudžbini. Jedna porudžbina može imati više stavki.

| Kolona | Napomena |
|---|---|
| Id | PK |
| PorudzbinaId | FK → Porudzbine |
| ProizvodId | FK → Proizvodi |
| NazivProizvoda | **kopija** naziva iz trenutka kupovine |
| Kolicina | popunjeno kod proizvoda po komadu |
| SirinaCm, VisinaCm | popunjeno kod proizvoda po kvadratu |
| CenaStavke | **kopija** izračunate cene sa dodacima |

### IzabraniDodaci
Dodaci koje je kupac uključio u stavci. Naziv i procenat su kopije, da kasnija promena u `Dodaci` ne menja stare porudžbine.

| Kolona | Napomena |
|---|---|
| Id | PK |
| StavkaPorudzbineId | FK → StavkePorudzbine |
| Naziv | kopija |
| ProcenatPovecanja | kopija |

### Fajlovi
Fajl kupca ili dizajn iz dizajnera. U bazi je samo podatak o fajlu, a sam fajl je na disku servera, van javnog foldera.

| Kolona | Napomena |
|---|---|
| Id | PK |
| StavkaPorudzbineId | FK → StavkePorudzbine |
| OriginalnoIme | kako se zvao kod kupca, samo za prikaz |
| SacuvanoIme | slučajno ime na disku; ime kupca se nikad ne koristi u putanji |
| VelicinaBajtova | |
| Izvor | enum: `KupacPoslao` / `Dizajner` |
| DatumUploada | |

## Dogovorena pravila obračuna

- **Po komadu:** cena tiraža × (1 + zbir procenata / 100).
- **Po kvadratu:** površina (širina × visina, najmanje 1 m²) × cena po m² × (1 + zbir procenata / 100). Površina je tačna, ne zaokružuje se na ceo m². Računa se **po meri kupca**, ne po širini role koja se troši (odluka 1. 12. 2026).
- **Granice mera:** visina nema gornju granicu. Širina ima (najveća širina materijala), ali je za sada ne proveravamo; dolazi uz tabelu `Sirine`.
- Procenti se **sabiraju**.
- Konačna cena se zaokružuje **jednom, na kraju**, na ceo dinar, a 0,5 ide naviše: `Math.Round(cena, 0, MidpointRounding.AwayFromZero)`.
- Novac je `decimal` u C#-u i `numeric` u PostgreSQL-u.
- Cenu računa server. Iznosu koji pošalje browser se ne veruje.

## Pravila za fajlove (odluka 6. 12. 2026)

- Dozvoljeni formati u V1: `JPG`, `PNG`, `TIFF`, `PSD`, `PDF` i `AI` (sa PDF kompatibilnošću). `EPS` i `CDR` se ne primaju. Maksimalna veličina fajla je **200 MB**.
- Server proverava sadržaj fajla po prvim bajtovima (*magic bytes*), nikad samo ekstenziju.
- Fajlovi se čuvaju u **privatnom Cloudflare R2** skladištu (u razvoju može i lokalni folder van `wwwroot` preko istog interfejsa). U bazi se čuva samo nasumični ključ objekta (`ObjectKey`), nikad javni link ni ime fajla kupca.
- Kupčevi fajlovi se ne serviraju javno. Zaposleni u admin panelu dobijaju privremeni potpisani link (*Presigned URL*, 5 minuta) tek pošto API proveri prijavu.
- Napušteni fajlovi (bez porudžbine) brišu se automatski posle 7 dana R2 *Lifecycle* pravilom.

## Otvoreno

- Najveća dozvoljena veličina fajla (podešavanje, ne deo šeme).
- Lista statusa porudžbine. Predlog je u [planu funkcionalnosti](../../docs/plan-funkcionalnosti.md), deo 4.3.
- Da li dodaci ikad treba da budu „jedno od više“ (npr. mat ili sjaj). Ako da, dodaje se grupa u `Dodaci`.
- **Dodaci koji nisu procenat (pitanje za tatu, 1. 12. 2026):** ringle na ceradi verovatno idu po komadu, podramnik po dužini. Ako je tako, `Dodaci` dobija kolonu za način naplate. Do tada su svi dodaci procenat, a probni procenti su izmišljeni.
- **`Sirine` odložene (1. 12. 2026):** cena se računa po meri kupca, pa lista širina role nije potrebna. Kad dođe granica širine, verovatno je dovoljna kolona `NajvecaSirinaCm` u `Proizvodi` umesto tabele.
- Da li `IzabraniDodaci` treba `DodatakId` (pokazivač na šifarnik), pored kopije.

Pitanja iz [plana funkcionalnosti](../../docs/plan-funkcionalnosti.md) (18. 11. 2026). Šema se zbog njih još ne menja:

- **Fajl stiže pre porudžbine** (zbog korpe): `Fajlovi.StavkaPorudzbineId` mora da sme da bude prazno dok porudžbina ne stigne. Napušteni fajlovi se brišu posle npr. 7 dana, a ID fajla mora da bude nepogodiv (GUID).
- **Ispravljeni fajlovi:** stavka može da ima više fajlova (prvi i ispravke), pa treba znati koji važi.
- **Rezultat automatske provere fajla:** nove kolone u `Fajlovi` ili jedan izveštaj.
- **Plaćanje karticom:** `NacinPlacanja` dobija `Kartica`, i treba zapis o plaćanju (plaćeno, datum, broj transakcije iz banke).
- **Tajni token** za stranicu statusa porudžbine (link iz mejla).
- **Uz status:** razlog za ispravku fajla, broj pošiljke, interna napomena; možda i istorija statusa.
- **Firma:** adresa firme na predračunu može da se razlikuje od adrese dostave.
- **Proizvodi:** rok izrade; gde stoje specifikacija i česta pitanja.
- **Fiskalni račun:** da li admin treba polje „fiskalni račun izdat“. Zavisi od odgovora knjigovođe (vidi plan, deo 11).
- **Fizičko lice ili firma:** `Porudzbine` treba da zna koji je od dva tipa kupca (firma ima PIB, i za nju se izdaje faktura, a za fizičko lice fiskalni račun). Danas se to vidi samo po tome da li su `NazivFirme` i `PIB` popunjeni.
- **Dostava ili lično preuzimanje:** polje u `Porudzbine`; cena dostave nije u cenama stavki.
- **Dizajner:** gde se čuva dizajn za kasniju izmenu i kako postaje PDF za štampu (najveći tehnički rizik, proveravamo ga u probnom prototipu).
- **Formati proizvoda po komadu (6. 12. 2026):** nova tabela `FormatiProizvoda` (obrezana širina i visina u mm, prepust u mm, bezbedna zona u mm), jer vizit karte imaju dve dimenzije (`90×50` i `85×55`) u okviru jednog proizvoda, a flajeri po jednu (`A6`, `A5`, `A4`). Dodaje se u Koraku 3.3.


## Rešeno

- Dodaci u bazi: tabela `Dodaci` (1. 12. 2026, migracija `DodaciProizvoda`), probni dodaci u `probni-podaci.sql`, sekcija 6.
- Redosled proizvoda na sajtu: dodata kolona `Proizvodi.RedosledPrikaza` (24. 11. 2026, migracija `DodatRedosledPrikazaProizvoda`). API ređa po njoj, a pri istom broju po nazivu; redosled kategorije više ne utiče na listu proizvoda. Prvo folije, flajeri na kraju (A6, A5, A4); brojevi za probne podatke su u `probni-podaci.sql`, sekcija 5.
- Kratak opis proizvoda: dodata kolona `KratakOpis` (21. 11. 2026). Kategorije ostaju u šemi i svaki proizvod ima kategoriju. Enum se zove `NacinObracuna`.
- PDV: firma nije u sistemu PDV-a, pa je svaka cena u bazi konačna, bez PDV-a (18. 11. 2026). Ako firma kasnije uđe u PDV, cene se preračunavaju.
- Više proizvoda u jednoj porudžbini: da, preko korpe (18. 11. 2026). Šema to već podržava (`Porudzbine ──< StavkePorudzbine`).
