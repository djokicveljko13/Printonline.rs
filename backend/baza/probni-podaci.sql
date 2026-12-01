-- PROBNI PODACI za razvoj. Sve cene u ovom fajlu su IZMIŠLJENE ("probna cena").
-- Pre puštanja sajta zamenjuju se pravim cenama (vidi docs/plan-funkcionalnosti.md, uslovi za puštanje).
--
-- Pokretanje: pgAdmin, desni klik na bazu printonline, Query Tool, nalepi ceo fajl, F5.
-- Pokreće se jednom, na praznim tabelama. Ako nešto pukne, BEGIN/COMMIT poništava sve,
-- pa nema polovičnog unosa. Drugo pokretanje puca na jedinstvenom Slug-u (to je u redu).
--
-- Redosled je bitan: prvo kategorije, pa proizvodi, pa cene i redosled prikaza (svako se oslanja na prethodno).

BEGIN;

-- 1. Kategorije
INSERT INTO "Kategorije" ("Naziv", "Slug", "RedosledPrikaza") VALUES
  ('Digitalna štampa', 'digitalna-stampa', 1),
  ('Veliki format',    'veliki-format',    2);

-- 2. Proizvodi po komadu (cena dolazi iz tabele CenovniRazredi, pa je CenaPoKvadratu prazna)
INSERT INTO "Proizvodi" ("KategorijaId", "Naziv", "Slug", "Opis", "KratakOpis", "NacinObracuna", "CenaPoKvadratu", "Aktivan")
SELECT k."Id", v.naziv, v.slug, v.opis, v.kratak, 'PoKomadu', NULL, true
FROM "Kategorije" k
JOIN (VALUES
  ('digitalna-stampa', 'Vizit karte',  'vizit-karte',  'Vizit karte u više tiraža. Štampa se u boji sa obe strane.', 'Vizit karte za firme i samostalne radnike.'),
  ('digitalna-stampa', 'Flajeri A6',   'flajeri-a6',   'Flajeri formata A6 (105 × 148 mm) u više tiraža.',           'Mali flajeri za deljenje na ulici ili uz račun.'),
  ('digitalna-stampa', 'Flajeri A5',   'flajeri-a5',   'Flajeri formata A5 (148 × 210 mm) u više tiraža.',           'Flajeri za cenovnike, akcije i pozivnice.'),
  ('digitalna-stampa', 'Flajeri A4',   'flajeri-a4',   'Flajeri formata A4 (210 × 297 mm) u više tiraža.',           'Veći flajeri i jednostrani prospekti.'),
  ('digitalna-stampa', 'Plakat A3',    'plakat-a3',    'Plakati formata A3 (297 × 420 mm), od jednog komada.',       'Plakati za izlog, oglasnu tablu i događaje.'),
  ('veliki-format',    'Roll up baner','roll-up-baner','Roll up baner sa postoljem, dimenzije 85 × 200 cm.',          'Pokretni baner za sajmove i prodajna mesta.')
) AS v(kategorija, naziv, slug, opis, kratak) ON k."Slug" = v.kategorija;

-- 3. Proizvodi po kvadratu (cena po m² je u samom proizvodu, tiraži ne postoje)
INSERT INTO "Proizvodi" ("KategorijaId", "Naziv", "Slug", "Opis", "KratakOpis", "NacinObracuna", "CenaPoKvadratu", "Aktivan")
SELECT k."Id", v.naziv, v.slug, v.opis, v.kratak, 'PoKvadratu', v.cena, true
FROM "Kategorije" k
JOIN (VALUES
  ('veliki-format', 'PVC folija, sjaj',                    'pvc-folija-sjaj',       'Samolepljiva PVC folija sa sjajnom površinom. Cena se računa iz unetih mera.',                 'Samolepljiva folija za izloge, vozila i table.',        1300),
  ('veliki-format', 'PVC folija, mat',                     'pvc-folija-mat',        'Samolepljiva PVC folija sa mat površinom. Cena se računa iz unetih mera.',                     'Mat folija bez odsjaja.',                               1400),
  ('veliki-format', 'Perforirana folija (one vision)',     'perforirana-folija',    'Perforirana folija za staklo: spolja se vidi slika, a iznutra se gleda kroz nju.',             'Folija za izloge i stakla na vozilima.',                1700),
  ('veliki-format', 'Fototapeta',                          'fototapeta',            'Tapeta sa vašom slikom, štampana po meri zida.',                                               'Vaša slika na celom zidu.',                             2200),
  ('veliki-format', 'Slikarsko platno (canvas)',           'slikarsko-platno',      'Slika štampana na platnu. Cena se računa iz unetih mera.',                                     'Fotografije i slike na platnu.',                        2500),
  ('veliki-format', 'Poster papir, city light 150 g',      'poster-papir-city-light','Poster papir gramature 150 g za osvetljene vitrine (city light).',                            'Poster za osvetljene vitrine i stajališta.',            950),
  ('veliki-format', 'Bilbord na bluebacku',                'bilbord-blueback',      'Bilbord na blueback papiru za velike reklamne površine.',                                      'Papir za bilborde i velike reklamne table.',            900),
  ('veliki-format', 'Cerada',                              'cerada',                'Cerada sa štampom i ringlama, štampa se po meri.',                                             'Cerade i baneri za spoljašnju upotrebu.',               1600),
  ('veliki-format', 'Stikeri na PVC foliji',               'stikeri-pvc',           'Stikeri u više oblika, štampani na PVC foliji i isečeni po konturi.',                          'Nalepnice za proizvode, vozila i izloge.',              1800)
) AS v(kategorija, naziv, slug, opis, kratak, cena) ON k."Slug" = v.kategorija;

-- 4. Cene po tiražu (samo za proizvode po komadu). Cena je za ceo tiraž, ne po komadu.
INSERT INTO "CenovniRazredi" ("ProizvodId", "Kolicina", "Cena")
SELECT p."Id", v.kolicina, v.cena
FROM "Proizvodi" p
JOIN (VALUES
  ('vizit-karte',   100,  1800), ('vizit-karte',   250,  2900), ('vizit-karte',   500,  4200), ('vizit-karte',   1000,  6500),
  ('flajeri-a6',    100,  1500), ('flajeri-a6',    500,  3800), ('flajeri-a6',    1000,  6000),
  ('flajeri-a5',    100,  2200), ('flajeri-a5',    500,  5600), ('flajeri-a5',    1000,  9000),
  ('flajeri-a4',    100,  3500), ('flajeri-a4',    500,  9500), ('flajeri-a4',    1000, 16000),
  ('plakat-a3',       1,   450), ('plakat-a3',       5,  1900), ('plakat-a3',      10,  3400),
  ('roll-up-baner',   1,  6900), ('roll-up-baner',   2, 12500), ('roll-up-baner',   5, 29000)
) AS v(slug, kolicina, cena) ON p."Slug" = v.slug;

-- 5. Redosled na sajtu (manji broj ide pre). Brojevi idu po 10,
--    da novi proizvod može da stane između dva postojeća.
--    Prvo folije, zatim ostali veliki format, pa digitalna štampa; flajeri na kraju (A6, A5, A4).
--    Vezujemo preko Slug-a, a ne Id-a, jer Id dodeljuje baza i na drugoj bazi može da bude drugačiji.
UPDATE "Proizvodi" SET "RedosledPrikaza" = 10  WHERE "Slug" = 'pvc-folija-sjaj';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 20  WHERE "Slug" = 'pvc-folija-mat';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 30  WHERE "Slug" = 'perforirana-folija';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 40  WHERE "Slug" = 'stikeri-pvc';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 50  WHERE "Slug" = 'cerada';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 60  WHERE "Slug" = 'bilbord-blueback';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 70  WHERE "Slug" = 'poster-papir-city-light';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 80  WHERE "Slug" = 'fototapeta';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 90  WHERE "Slug" = 'slikarsko-platno';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 100 WHERE "Slug" = 'roll-up-baner';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 110 WHERE "Slug" = 'plakat-a3';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 120 WHERE "Slug" = 'vizit-karte';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 130 WHERE "Slug" = 'flajeri-a6';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 140 WHERE "Slug" = 'flajeri-a5';
UPDATE "Proizvodi" SET "RedosledPrikaza" = 150 WHERE "Slug" = 'flajeri-a4';

COMMIT;

-- 6. Probni dodaci. Procenti su IZMIŠLJENI. 30 znači +30%.
--    Pokreće se SAMO ova sekcija (BEGIN do COMMIT) ako su sekcije 1-5 već unete.
--    Vezujemo preko Slug-a, kao u sekciji 4.
BEGIN;

INSERT INTO "Dodaci" ("ProizvodId", "Naziv", "ProcenatPovecanja")
SELECT p."Id", v.naziv, v.procenat
FROM "Proizvodi" p
JOIN (VALUES
  ('vizit-karte', 'Plastifikacija',    20),
  ('vizit-karte', 'Zaobljeni uglovi',  10),
  ('flajeri-a5',  'Dvostrana štampa',  40),
  ('cerada',      'Ringlovanje',       10)
) AS v(slug, naziv, procenat) ON p."Slug" = v.slug;

COMMIT;

-- Provera posle pokretanja (pokreni posebno):
--   SELECT "RedosledPrikaza", "Naziv", "NacinObracuna", "CenaPoKvadratu" FROM "Proizvodi" ORDER BY "RedosledPrikaza";   -- 15 redova, nijedan sa 0
--   SELECT p."Naziv", c."Kolicina", c."Cena" FROM "CenovniRazredi" c JOIN "Proizvodi" p ON p."Id" = c."ProizvodId" ORDER BY p."Id", c."Kolicina";   -- 19 redova
--   SELECT p."Naziv", d."Naziv", d."ProcenatPovecanja" FROM "Dodaci" d JOIN "Proizvodi" p ON p."Id" = d."ProizvodId" ORDER BY p."Id", d."Id";   -- 4 reda
