# Plan: funkcionalnosti PrintOnline.rs

Odobreno 18. 11. 2026, očišćeno i ažurirano 21. 11. 2026. Pravila rada su u [CLAUDE.md](../CLAUDE.md), izgled u [dizajn.md](dizajn.md), baza u [backend/baza/sema-baze.md](../backend/baza/sema-baze.md), a istraživanje konkurencije i izvori u [arhiva/istrazivanje.md](arhiva/istrazivanje.md). Kod se piše korak po korak, a svaki korak se posebno odobrava.

## 1. Odluke (Veljko)

- **PrintOnline je glavni brend.** Grafo dizajn se vidi u logou („by Grafo dizajn“) i u jednoj sekciji „Ko stoji iza“.
- **Sve ide preko sajta**, jer tata želi što manje komunikacije. Status porudžbine, ispravka fajla i pitanja idu preko sajta i mejla, ne telefonom.
- **Korpa je u prvoj verziji**, sa više proizvoda u porudžbini i bez kupčevih naloga. Pamti se u browseru.
- **Plaćanje karticom je cilj**, pored pouzeća i predračuna, ali **ne blokira puštanje sajta** (Intesa, ugovor ne može odmah). Sajt kreće sa pouzećem i predračunom, a kartica se uključuje kad banka odobri.
- **Sajt se pušta tek kad dizajner radi.**
- **Cene stižu naknadno.** Do tada radimo sa test podacima, jasno označenim „probna cena“.
- **Proizvodi su bez kategorija na sajtu** (19–21. 11. 2026): svi su zajedno, uz svaki čemu služi, opis i materijal. Kategorije se vraćaju kad stigne više proizvoda; tabela u bazi ostaje.
- **Katalog u bazi (21. 11. 2026):** nova kolona `KratakOpis` (rečenica „čemu služi“ za karticu); kategorije ostaju u šemi i svaki proizvod pripada jednoj; enum se zove `NacinObracuna`. Backend kod piše Claude, jednostavno kao junior, uz objašnjenje svakog koraka.
- **Pretraga je u headeru** i vodi na `/proizvodi?pretraga=…` (lista svih proizvoda, filtrirana po upisanoj reči, bez obzira na velika slova i kvačice). Predlozi dok se kuca su za kasnije.
- **AI generisanje slika** za kupce dolazi posle prve verzije, **pored dizajnera, a ne umesto njega** (potvrđeno 24. 11. 2026): AI daje sliku, a tekst, format i napust se doteruju u dizajneru. **Promo artikli** (Promobox API) takođe kasnije.
- **Izbor na klik (24. 11. 2026):** na stranici proizvoda kupac bira, a ne kuca: tiraži su dugmad sa cenama, a kod proizvoda po m² su popularne mere dugmad. Uz njih postoji i „Svoja mera“ za kupca kome nijedna ne odgovara. Korpa ostaje u V1 (potvrđeno istog dana).

**Napomena o obimu:** prva verzija je veća nego u prvobitnom CLAUDE.md (korpa, kartica, status i ispravka fajla preko linka, dizajner), pa je put do puštanja duži. Zato gradimo deo po deo. Ugovor sa bankom tata treba da pokrene odmah, jer traje nedeljama i ne zavisi od nas.

## 2. Gde smo (7. 12. 2026)

**Urađeno:**
- Šema baze (10 tabela). U bazi su tabele kataloga (`Kategorije`, `Proizvodi`, `CenovniRazredi`, `Dodaci`) sa probnim podacima: 15 proizvoda, izmišljene cene i dodaci. Migracije: `KatalogProizvoda`, `DodatRedosledPrikazaProizvoda`, `DodaciProizvoda`.
- Backend: EF Core, `GET /api/proizvodi` (aktivni proizvodi po `RedosledPrikaza`, sa cenom „od“) i `GET /api/proizvodi/{slug}` (sa dodacima), CORS samo u razvoju.
- Obračun cene na serveru (1. 12. 2026): `Pricing/ObracunCene.cs` (po komadu, po m² po meri kupca, dodaci, zaokruživanje) i `GET /api/proizvodi/{slug}/cena?kolicina=` ili `?sirinaCm=&visinaCm=`, uz `&dodatak=`. Pokriveno sa 20 xUnit testova (`backend/PrintOnline.Api.Tests`).
- shadcn/ui postavljen (1. 12. 2026, Radix, obučen u naše boje i fontove; vidi `dizajn.md`, deo 5).
- Redizajn u kodu (6. 12. 2026): tokeni u `globals.css`, dvoredni header sa pretragom i najtraženijim proizvodima, tamni futer sa pravim proizvodima iz API-ja, početna stranica (`HeroCalculator`, `OrderProcessShowcase`, `FoilRevealHeading`, `ProductGrid`), stranica proizvoda sa tabovima (`ProductInfoTabs`) i novim `PriceCalculator`-om (prenos dimenzija iz URL-a, popularne mere i svoja mera, tiraži, dodaci, serverska cena sa debounce-om i zaštitom od zastarelog odgovora).
- Dogovoren plan za slanje fajla, automatsku proveru, pregled na proizvodu i čuvanje na Cloudflare R2 (6. 12. 2026; vidi deo 5).
- Korak 3.1A (6. 12. 2026): `Files/ProveraFajla.cs` prepoznaje format po prvim bajtovima (AI sa PDF kompatibilnošću se vodi kao `Pdf`) i proverava veličinu do 200 MB. Pokriveno sa 12 xUnit testova (ukupno ih je 32). Još ga ne poziva nijedan endpoint.

- Korak 3.1B-1 (7. 12. 2026): `ProveraFajla.IzracunajPpi` i `ProveraFajla.OceniRezoluciju` (zeleno, žuto, crveno po grupi proizvoda, privremeni pragovi), uz 18 novih testova (ukupno 50). Još ih ne poziva nijedan endpoint.

- Korak 3.1B-2, prvi deo (7. 12. 2026): `ProveraFajla.IstiOblik` poredi oblik slike sa naručenom merom (do 3% razlike, orijentacija nije bitna; za vizitke i flajere se prosleđuje mera sa prepustom), uz 6 novih testova (ukupno 56).

- Korak 3.1B-2, drugi deo (7. 12. 2026): `ProveraFajla.PredloziMere` vraća dve mere u celim cm u koje slika staje cela, okrenute kao porudžbina, uz 5 novih testova (ukupno 61). **Za kasnije:** pri povezivanju sa proizvodima proveriti najveću širinu materijala za predloženu meru; na pregledu (3.5) okrenuti otisak prema slici.

- Korak 3.1B-2, treći deo (8. 12. 2026): `ProveraFajla.OceniStranuPdf` ocenjuje veličinu strane PDF-a za vizitke i flajere, uz 8 novih testova (ukupno 69). **Odluke:** tolerancija je ±1 mm; sa prepustom je zeleno, bez prepusta žuto, druga veličina istog oblika takođe žuto, a drugi oblik crveno. **Za kasnije (3.2):** strana veličine 0 (oštećen PDF) mora da se odbije pre ove provere, jer bi poređenje oblika delilo nulom.

- Korak 3.1B-3 (8. 12. 2026): `ProveraFajla.OceniBoje` vraća nivo i upozorenje za kupca, uz 4 nova testa (ukupno 73). **Odluka:** RGB je zeleno uz upozorenje da boje mogu da izgledaju malo drugačije (ranije je bilo žuto); CMYK i siva skala su zeleno bez poruke, ostalo je žuto. Pregled na ekranu ne pokazuje razliku u bojama, pa upozorenje na ekranu (3.5) mora da bude dobro vidljivo.

- Korak 3.2, prvi deo (8. 12. 2026): dodat paket `Magick.NET-Q8-AnyCPU` 15.1.2. `Files/CitanjeSlike.Procitaj` iz zaglavlja JPG-a čita širinu, visinu i prostor boja, a za fajl koji ne može da pročita vraća `null`; uz 4 nova testa (ukupno 77). Još ga ne poziva nijedan endpoint. **Nije provereno:** prava fotografija sa telefona i CMYK fajl iz štamparije (testovi sami prave slike). Zaglavlje ne dokazuje da je cela slika ispravna.

- Korak 3.2, drugi deo (8. 12. 2026): `CitanjeSlike.Procitaj(putanja, format)` čita JPG, PNG, TIFF i PSD (format dolazi iz `PrepoznajFormat`; za `Pdf` baca grešku), ukupno 90 testova. **Nije provereno:** pravi fajlovi iz Photoshop-a i štamparije.

- Korak 3.2, treći deo (8. 12. 2026): dodat paket `PdfPig` 0.1.16. `Files/CitanjePdf.Procitaj` vraća mere strana PDF/AI fajla u mm ili poruku (zaključan, oštećen, više od 2 strane, strana veličine 0), uz 6 testova (ukupno 96). **Odluke:** PDF ostaje među formatima; najviše 2 strane; boje i slike unutar PDF-a se ne proveravaju automatski, gleda ih zaposleni. **Nije provereno:** pravi PDF i AI fajlovi. **Otvoreno pre kupaca:** PDF sa oznakama za sečenje ima veću stranu od formata, pa treba čitati `BleedBox`/`TrimBox`.

- Korak 3.2, četvrti deo (8. 12. 2026): `CitanjePdf` meri `BleedBox` ako postoji, a inače celu stranu, uz 4 nova testa (ukupno 100). Time je rešen PDF sa oznakama za sečenje koji ima `BleedBox`; `TrimBox` ne čitamo. **Nije provereno:** pravi PDF sa oznakama (testovi su ručno pisani).

**Sledeće (ostatak 3.2):** u `OceniStranuPdf` prepust veći od traženog (do 5 mm po strani, jednak po širini i visini) računati kao zeleno (**privremena odluka 8. 12. 2026, tata da potvrdi**), pa slika za pregled uz ograničenje broja piksela; redosled ostalih celina je u delu 5.7.

## 3. Po čemu se izdvajamo

**Poruka:** PrintOnline je štampa koju od početka do kraja naručite na sajtu. Cenu vidite odmah, fajl proveravamo pre štampe, a porudžbinu pratite bez ijednog poziva. Većina domaćih štamparija radi „pošaljite upit, pa čekajte ponudu“ ili „pozovite nas“.

Šest obećanja, i svako postaje funkcionalnost:
1. **Cena odmah:** kalkulator na svakom proizvodu, bez upita. Jedna cena, bez PDV-a.
2. **Sve preko sajta:** porudžbina, plaćanje, ispravka fajla i status. Kupac ne mora da zove, a štamparija ne odgovara na pozive.
3. **Fajl proveren dva puta:** automatski odmah posle slanja, pa čovek pre štampe.
4. **Bez žargona:** „za ogradu gradilišta“ umesto „frontlit 440 g“. Stručni izraz ostaje, uz objašnjenje.
5. **Jasni rokovi i dostava:** rok izrade i pravila dostave napisana pre porudžbine.
6. **Plaćanje kako kupcu odgovara:** karticom, pouzećem, a firme i po predračunu.

**Ko stoji iza:** na početnoj je jedna sekcija: „Iza PrintOnline-a stoji štamparija Grafo dizajn iz Jagodine, osnovana 2008.“ (nikad „20+ godina“ bez dokaza), sa pravom fotografijom i vezom ka grafodizajn.com.

**Telefon:** zakon traži da broj bude dostupan, pa stoji u futeru i na stranici Kontakt. Ne koristimo ga kao dugme niti pozivamo kupce da zovu. Umesto toga su forma „Pošaljite pitanje“, česta pitanja i vodiči.

**Kako da nas ljudi nađu:** posebna stranica za svaki proizvod (statički export je dobar za Google), vodiči (kako pripremiti fajl, koja folija ide na izlog), recenzije, Instagram sa pravim radovima i veza sa grafodizajn.com.

## 4. Spisak funkcionalnosti

Oznake: **V1** prva verzija (sajt se pušta tek kad je sve to gotovo), **V2** prvo sledeće izdanje, **K** kasnije, **?** čeka odluku.

### 4.1 Javni sajt
- **V1** Katalog: svi proizvodi zajedno, kartica sa „od“ cenom iz API-ja, pretraga iz headera.
- **V1** Stranica proizvoda: fotografije, za šta se koristi, specifikacija (materijal, gramatura, unutra ili spolja, najveća širina), rok izrade, zahtevi za fajl, šablon za preuzimanje (PDF sa napustom), česta pitanja.
- **V1** Kalkulator po komadu: tiraži su lista sa ukupnom cenom i cenom po komadu, bez padajućeg menija. Dodaci su kvačice.
- **V1** Kalkulator po m²: popularne mere su dugmad (klik, pa odmah cena). Ispod je „Svoja mera“: širine materijala su dugmad, a visina se unosi u cm. Površina i cena se vide odmah, a minimum od 1 m² je jasno objašnjen.
- **V1** Jedna cena, bez PDV-a, uz napomenu da prodavac nije u sistemu PDV-a. Dostava nije u ceni.
- **V1** Izbor načina: „Imam fajl“ ili „Napravi u dizajneru“. Opcija „Treba mi dizajn, uradite vi“ **ne postoji** (firma ne radi dizajn za kupce, odluka tate, 18. 11. 2026).
- **V1** Slanje fajla: prevuci ili izaberi fajl, traka napretka, provera tipa i veličine, automatska provera (deo 5) i rezultat običnim jezikom. Porudžbina se ne može poslati dok fajl ne prođe proveru.
- **V1** Pregled pre porudžbine: kupac vidi sličicu sa linijama reza i napusta i potvrđuje „Pregledao sam i odobravam štampu“.
- **V1** Dizajner (Fabric.js ili Konva; biramo kroz probni prototip): platno u tačnoj razmeri sa napustom i sigurnom zonom, tekst, slika, osnovni oblici, pozadina, poništi i ponovi, izvoz u fajl za štampu.
- **V1** Sadržaj: Početna, Kako poručiti, Priprema fajla za štampu, Pomoć pri izboru (vodič kroz materijale), Kontakt, Uslovi kupovine, Politika privatnosti i Česta pitanja.
- **V1** Forma na stranici Kontakt, za pitanje ili zahtev za ponudu za ono čega nema u katalogu. Stiže firmi mejlom.
- **V2** Skica razmere za veliki format (silueta čoveka pored cirade 3 × 1 m), gotovi šabloni u dizajneru, galerija pravih radova i ocene kupaca.
- **?** Fontovi u dizajneru i na ćirilici (mnogi kupci žele ćirilicu na vizitkama). Paket uzoraka materijala za firme i agencije.
- **K** Promo artikli preko Promobox API-ja. Šta tačno API daje proveravamo kad dođe na red. Poziv ide preko našeg .NET API-ja, a ključ ostaje na serveru. (Sajt promobox.rs je pri proveri vraćao grešku sertifikata.)

### 4.2 Korpa, plaćanje i porudžbina (V1, bez naloga)
- Na stranici proizvoda je „Dodaj u korpu“, a u zaglavlju broj stavki.
- Korpa se pamti u browseru (localStorage): samo ID proizvoda, izabrane opcije i ID poslatog fajla. **Cena i sam fajl se tamo ne čuvaju.**
- Stavka ulazi u korpu tek kad ima fajl koji je prošao automatsku proveru. Dizajn iz dizajnera se izveze u fajl i prolazi istu proveru.
- Stranica korpe: stavke sa sličicom, opcijama, fajlom i rezultatom provere i dugmetom za uklanjanje. Cena se svaki put uzima sveža od API-ja. Stavka se menja tako što se ukloni i doda ponovo.
- Porudžbina je na jednoj strani, kao kod Shopify-a. Levo: kontakt, fizičko lice ili firma (naziv, PIB), adresa, način plaćanja, napomena i saglasnost sa uslovima. Desno: stavke i ukupna cena, izbor „Dostava“ ili „Lično preuzimanje u Jagodini“ i napomena da dostavu plaća kupac kuriru. Na telefonu je pregled sklopljen na vrhu.
- **Načini plaćanja:**
  - **Kartica** (spisak kartica zavisi od banke). Kupac plaća na stranici banke, pa podaci kartice nikad ne dolaze na naš server. Banka potvrđuje plaćanje direktno našem serveru; povratku browsera sa stranice banke ne verujemo. Ako se porudžbina otkaže, novac se vraća.
  - **Pouzeće.**
  - **Predračun za firme:** stiže automatski mejlom, sa podacima za uplatu i IPS QR kodom. Kad uplata stigne, zaposleni označi „Plaćeno“.
- Pri slanju API ponovo računa cenu svake stavke iz baze. Ako se cena u međuvremenu promenila, kupac vidi novu cenu pre potvrde.
- Stranica „Hvala“ pokazuje broj porudžbine i šta sledi, a korpa se tada prazni.
- **Stranica porudžbine preko tajnog linka iz mejla:** pokazuje status i šta sledi, a kad zatreba, i dugme za slanje ispravljenog fajla. Radi bez naloga i bez poziva.
- **Automatski mejlovi:** potvrda kupcu, obaveštenje firmi, predračun, „treba izmena fajla“ (sa razlogom i linkom), „u izradi“ i „poslato“ (sa brojem pošiljke).
- Ograničenje koje prihvatamo: korpa važi samo na uređaju na kom je napravljena.

### 4.3 Admin panel (zaposleni)
- **V1** Prijava; server proverava svaki admin zahtev.
- **V1** Lista porudžbina: kartice po statusu sa brojem novih, pretraga po broju i imenu, najnovije na vrhu.
- **V1** Detalj porudžbine: podaci kupca, stavke sa opcijama i cenom (kopije iz trenutka kupovine), plaćanje, fajlovi sa izveštajem automatske provere, preuzimanje fajla.
- **V1** Promena statusa jednim klikom, a kupac automatski dobija mejl. Za „treba izmena fajla“ zaposleni bira jedan od ponuđenih razloga i po potrebi dopiše rečenicu; kupac dobija objašnjenje i link.
- **V1** Broj pošiljke (ide u mejl „poslato“), oznaka „Plaćeno“ za predračun i interna napomena.
- **V1** Povraćaj novca za karticu radi se u portalu banke, a u adminu se samo označi.
- **V2** Izmena proizvoda i cena iz panela. Do tada cene menjamo mi kroz bazu.
- **K** Kurirska integracija, kupčevi nalozi, interna aplikacija.

**Ponuđeni razlozi za „treba izmena fajla“** (predlog; tata je rekao „loša rezolucija i slično“, pa ih potvrđuje na primerima iz prakse):
1. Premala rezolucija za naručenu veličinu.
2. Dimenzije ili odnos stranica ne odgovaraju naručenom formatu.
3. Nema napusta (bleed), a motiv ide do ivice.
4. Važan tekst ili logo je preblizu ivici reza.
5. Pogrešne boje ili profil (RGB gde je potreban CMYK, ili obrnuto).
6. Fontovi nisu ugrađeni ili pretvoreni u krive (PDF).
7. Preterano tanke linije koje se neće videti.
8. Fajl je oštećen, prazan ili se ne može otvoriti.
9. Pogrešan broj ili raspored strana.
10. Tuđi ili zaštićeni sadržaj (logo, fotografija) bez dozvole.

**Predlog statusa** (u šemi je lista još otvorena):
1. **Čeka plaćanje:** kod kartice dok banka ne potvrdi, kod predračuna dok uplata ne stigne.
2. **Nova:** fajl je prošao automatsku proveru, čeka pregled zaposlenog.
3. **Treba izmena fajla.**
4. **U izradi.**
5. **Poslato** ili **Spremno za preuzimanje.**
6. **Završeno.**

Pre slanja porudžbina može da pređe u **Otkazano**, uz povraćaj novca ako je plaćena. Za predračun tačan redosled (prvo uplata ili prvo provera fajla) dogovaramo u fazi backenda.

## 5. Automatska provera fajla, pregled i čuvanje (odluke 6. 12. 2026)

Deo onoga što radi profesionalna provera pre štampe radimo besplatnim komercijalnim bibliotekama na .NET serveru. Cilj je da provera odmah posle slanja uhvati neupotrebljive fajlove i objasni problem običnim jezikom, pre porudžbine.

### 5.1 Dozvoljeni formati i veličina
- **Dozvoljeni formati u V1:** `JPG`, `PNG`, `TIFF`, `PSD`, `PDF` i `AI` (samo AI sačuvan sa podrazumevanom opcijom *Create PDF Compatible File*, što proveravamo po `%PDF-` zaglavlju).
- **Ne primamo:** `EPS` i `CDR` (CorelDRAW); kupcu unapred prikazujemo dozvoljene ekstenzije i pišemo da EPS/CDR izveze u PDF.
- **Maksimalna veličina fajla:** **200 MB** (pokriva višeslojne PSD i TIFF fajlove velikog formata, a štiti server i skladište).
- **Pravi tip fajla:** uvek se proverava po prvim bajtovima (*magic bytes*), nikad samo po ekstenziji u imenu fajla.

### 5.2 Mere, prepust i bezbedna zona (iz šablona štamparije)
- **Vizit karte** su **jedan proizvod** (`vizit-karte`), ali kupac na stranici proizvoda bira jednu od dve dimenzije (ista cena, različita dimenzija za proveru i porudžbinu). U bazi to modelujemo tabelom `FormatiProizvoda`.

| Proizvod | Obrezani format | Prepust (bleed) | Fajl sa prepustom | Bezbedna zona | Pikseli za 300 PPI (sa prepustom) |
|---|---|---|---|---|---|
| Vizit karta 9 × 5 | 90 × 50 mm | 1,5 mm | 93 × 53 mm | 3 mm | 1098 × 626 px |
| Vizit karta 8,5 × 5,5 | 85 × 55 mm | 1,5 mm | 88 × 58 mm | 3 mm | 1039 × 685 px |
| Flajer A6 | 105 × 148 mm | 3 mm | 111 × 154 mm | 5 mm | 1311 × 1819 px |
| Flajer A5 | 148 × 210 mm | 3 mm | 154 × 216 mm | 5 mm | 1819 × 2551 px |
| Flajer A4 | 210 × 297 mm | 3 mm | 216 × 303 mm | 5 mm | 2551 × 3579 px |

*(Napomena za štampariju: na PDF crtežu šablona za A6 greškom piše 108 mm širine sa prepustom umesto 111 mm = 105 + 3 + 3; treba ispraviti PDF pre postavljanja za preuzimanje.)*

- **Veliki format i proizvodi po m²** (cerade, folije, platno, tapete, posteri, bilbord): za sada bez prepusta (`0 mm`); proverava se da li odnos stranica odgovara naručenoj meri kupca i efektivna rezolucija.
- **Dvostrana štampa** (vizit karte i dvostrani flajeri): podrazumeva dva fajla (lice i poleđina) ili dvostrani PDF.

### 5.3 Pragovi rezolucije (PPI / DPI)
**Efektivni PPI/DPI** = širina slike u pikselima ÷ (širina otiska u cm ÷ 2,54). Ne veruje se metapodatku upisanom u fajl, nego stvarnom broju piksela na naručenoj veličini (kod PDF/AI fajlova proveravaju se ugrađene rasterske slike; čist vektor uvek prolazi).

| Grupa proizvoda | Naši proizvodi | Zeleno (idealno) | Žuto (upozorenje, može dalje) | Crveno (blokira) |
|---|---|---|---|---|
| Sitna štampa i nalepnice | Vizit karte, Flajeri A6/A5/A4, Stikeri na PVC foliji | ≥ 300 PPI | 150 do 299 PPI | < 150 PPI |
| Posteri, platno i zid | Plakat A3, Poster city light, Slikarsko platno, Fototapeta | ≥ 150 PPI | 100 do 149 PPI | < 100 PPI |
| Baneri, folije i cerade | Roll up baner, Cerada, PVC folija (sjaj i mat), Perforirana folija | ≥ 100 PPI | 50 do 99 PPI | < 50 PPI |
| Bilbordi | Bilbord na bluebacku | ≥ 50 PPI | 30 do 49 PPI | < 30 PPI |

**Privremeno (7. 12. 2026):** pragovi nisu provereni na mašinama štamparije. Radimo sa njima dok ih probna štampa ili iskustvo ne ospore. PPI se pre poređenja zaokružuje na ceo broj (1098 px na 93 mm je 299,88, a važi kao 300).

### 5.4 Semafor pravila
- **Crveno (blokira porudžbinu):** nedozvoljen, lažan, oštećen ili lozinkom zaključan fajl; prazan fajl ili veći od 200 MB; prevelik broj piksela (zaštita servera); pogrešan odnos stranica (> ~3% odstupanja od naručenog formata); rezolucija ispod donje granice iz tabele; pogrešan broj strana u PDF-u. Odbijeni fajlovi se odmah brišu i nikad ne idu na cloud skladište.
- **Žuto (upozorava običnim jezikom, ali kupac može da potvrdi i poruči):** fajl je u obrezanom formatu bez prepusta (npr. 90 × 50 mm umesto 93 × 53 mm); rezolucija u žutoj zoni; prostor boja koji nije `CMYK`, `RGB` ni siva skala; neugrađen font ili tekst preblizu ivice u PDF/AI fajlu.
- **Zeleno:** format sa prepustom, CMYK, siva skala ili RGB (uz upozorenje da boje u štampi mogu da izgledaju malo drugačije; odluka 8. 12. 2026) i rezolucija u ciljnoj zoni.
- **Bezbedna zona:** kod rasterskih slika mašina ne može da zna šta je logo ili tekst, pa se bezbedna zona prikazuje vizuelno na pregledu (isprekidana linija preko dizajna).

**Fajlovi koji nisu savršeni (privremena odluka 7. 12. 2026, proveriti u praksi):** kupci često šalju nesavršenu pripremu, pa blokiramo samo ono što bi sigurno ispalo loše.
- U V1: jasne poruke i pregled; kod proizvoda po meri, kad se odnos stranica ne slaže, **predlažemo meru koja odgovara slici** (npr. 80 × 60 ili 90 × 68 cm umesto 90 × 60; cenu ponovo računa server); kupac može i da izabere **isecanje ili belu ivicu**.
- Fajl kupca ne menjamo bez njegovog znanja: kupac vidi rezultat i potvrđuje, a original čuvamo.
- Kasnije, ako se pokaže potreba: automatski prepust i konverzija boja. AI uvećanje slike (*upscaling*) tek posle toga, jer izmišlja detalje.

### 5.5 Pregled dizajna na proizvodu pre potvrde
- Za svaki fajl koji prođe (zeleno ili žuto), .NET server generiše sliku za pregled (`JPG` ~1500 px širine), jer browser ne ume sam da prikaže `PSD`, `TIFF` i `AI`.
- U V1 prikazujemo **ravan prikaz proizvoda u tačnoj razmeri** (sa zaobljenim uglovima ako je uključen taj dodatak, i okretanjem lice/poleđina kod dvostrane štampe).
- Dugme **„Prikaži linije reza“** uključuje preko dizajna tri linije iz šablona štamparije: prepust, liniju reza i bezbednu zonu.
- Kupac štiklira potvrdu pregleda i tek tada klikće „Dodaj u korpu“. Fotografski 3D mockup ostaje za V2.

### 5.6 Biblioteke i čuvanje na Cloudflare R2
- **Biblioteke (.NET):**
  - `Magick.NET` (Apache 2.0): čitanje dimenzija, PPI/DPI, CMYK/RGB prostora i pravljenje slike za pregled iz `JPG`, `PNG`, `TIFF` i `PSD` fajlova.
  - `PdfPig` (Apache 2.0): čitanje `MediaBox`/`TrimBox`/`BleedBox` dimenzija, broja strana, fontova i rezolucije ugrađenih slika iz `PDF` i `AI` fajlova.
  - `PDFtoImage` / PDFium (MIT/BSD): renderovanje `PDF` i `AI` strane u sliku za pregled.
  - `AWSSDK.S3` (Apache 2.0): komunikacija sa Cloudflare R2.
  - **Ghostscript ne koristimo** (zbog AGPL licence za serverski rad i bezbednosnih rizika).
- **Cloudflare R2 i bezbednost:**
  - Bucket na R2 je **100% privatan**. U bazi u tabeli `Fajlovi` nikad ne čuvamo javni link, nego samo nasumični ključ objekta (`ObjectKey`, npr. `uploads/2026/12/{guid}.psd` i `previews/{guid}.jpg`) i `Guid` ID fajla.
  - Zaposleni u svom admin dashboardu (posle provere prijave na serveru) dobijaju **privremeni potpisani link (*Presigned URL*)** koji važi 5 minuta za preuzimanje originala za štampu. Isto važi za sliku pregleda kod kupca.
  - U R2 se podešava *Lifecycle* pravilo za automatsko brisanje nepovezanih fajlova (napuštene korpe) posle 7 dana.
  - U C# kodu R2 ide iza interfejsa `ISkladisteFajlova` (lokalni disk van `wwwroot` u razvoju dok R2 ključevi nisu uneti, R2 u produkciji i testiranju clouda).

### 5.7 Redosled izrade Koraka 3 (deo po deo)
1. **Korak 3.1A:** pravila za pravi tip fajla (*magic bytes*) i veličinu (do 200 MB) + xUnit testovi.
2. **Korak 3.1B:** pravila za geometriju (format, prepust, odnos stranica), efektivni PPI/DPI i boje (`CMYK`/`RGB`) + xUnit testovi.
3. **Korak 3.2:** čitanje stvarnih fajlova (`Magick.NET`, `PdfPig`) i pravljenje slike za pregled (`PDFtoImage`).
4. **Korak 3.3:** šema baze (`FormatiProizvoda`, DPI grupa na `Proizvodi`, dopuna tabele `Fajlovi`) i migracija.
5. **Korak 3.4:** `ISkladisteFajlova` (lokalno + Cloudflare R2) i endpoint `POST /api/fajlovi`.
6. **Korak 3.5:** frontend komponenta za slanje fajla, semafor izveštaj, ravan pregled sa linijama reza i izbor dimenzije vizit karte (`90×50` / `85×55`).

## 6. Tok podataka

- **Katalog:** browser traži listu od API-ja → API čita proizvode iz baze → JSON → React prikazuje kartice i filtrira po reči iz pretrage.
- **Cena:** izabrane opcije → API računa cenu iz baze (`decimal`) → prikaz.
- **Fajl:** browser šalje fajl na `POST /api/fajlovi` → API u privremenom fajlu proverava prve bajtove, veličinu, format/prepust, PPI i boje → ako je crveno, briše privremeni fajl i vraća grešku; ako je zeleno ili žuto, pravi sliku za pregled, šalje original i pregled u privatni Cloudflare R2 bucket, upisuje ključeve i izveštaj u `Fajlovi` i vraća `Guid` + kratkotrajni link za pregled → kupac pregleda dizajn sa linijama reza i potvrđuje.
- **Korpa:** postoji samo u browseru (localStorage): ID proizvoda, opcije i ID fajla.
- **Porudžbina:** korpa i podaci kupca → API validira, ponovo računa svaku stavku i upisuje `Porudzbine` i `StavkePorudzbine`. Za karticu sledi korak plaćanja, a za pouzeće i predračun idu mejlovi i stranica „Hvala“.
- **Kartica:** API pripremi plaćanje kod banke → browser ide na stranicu banke → banka javlja rezultat direktno API-ju → API proveri potpis poruke i označi porudžbinu kao plaćenu → mejlovi → kupac se vraća na `/placanje/rezultat`.
- **Status i ispravka fajla:** link iz mejla → stranica statusa → API pronalazi porudžbinu po tajnom tokenu → po potrebi novi fajl prolazi istu proveru.
- **Admin:** prijava → API proverava svaki zahtev → promena statusa → automatski mejl kupcu.

## 7. Mapa sajta (V1)

`/` · `/proizvodi` · `/proizvodi/[slug]` · `/dizajner/[slug]` · `/korpa` · `/porudzbina` · `/porudzbina/hvala` · `/porudzbina/status` (tajni link iz mejla) · `/placanje/rezultat` (povratak sa stranice banke) · `/kako-poruciti` · `/priprema-fajla` · `/pomoc-pri-izboru` · `/kontakt` · `/cesta-pitanja` · `/uslovi-kupovine` · `/politika-privatnosti` · `/admin` (prijava, lista, detalj)

Zbog statičkog exporta se `/proizvodi/[slug]` pravi pri build-u iz liste proizvoda, a cenu browser uvek učitava iz API-ja. Build čita proizvode sa produkcionog API-ja, pa novi ili izmenjen proizvod traži novi build i deploy. Static export smo zadržali i na VPS-u (odluka od 23. 11. 2026) zbog jednostavnosti i bezbednosti; okidači za prelazak na Next.js koji radi na serveru su u CLAUDE.md. Stranice statusa i admina su takođe statičke; podatke traže od API-ja tek u browseru, uz token iz linka ili posle prijave.

Raspored ključnih ekrana: početna je opisana u [dizajn.md](dizajn.md). **Proizvod po komadu** (vizitke): levo fotografije; desno dodaci, lista tiraža sa cenama, fajl ili dizajner, cena i „Dodaj u korpu“; ispod specifikacija, priprema fajla, šablon i pitanja. **Proizvod po m²** (cirada): širine kao dugmad, visina, površina, cena i dodaci. Zatim slanje fajla i provera (sličica sa linijama reza i napusta, izveštaj u zelenoj, žutoj ili crvenoj), korpa, porudžbina u dve kolone, hvala, stranica statusa, dizajner i admin (lista i detalj).

## 8. Redosled rada

**Faza 1: dizajn.** Fontovi, boje i izgled celog sajta su gotovi: redizajn na platnu je odobren 3. 12. 2026 (vidi [dizajn.md](dizajn.md)). Ostaje: prikupljanje (tata pokreće ugovor sa Intesom, snima fotografije proizvoda, knjigovođa odgovara na pitanja iz dela 10) i **probni prototip dizajnera** (Fabric.js ili Konva; da li možemo da dobijemo PDF tačne veličine sa napustom). Prototip radimo rano, jer je dizajner uslov za puštanje sajta i najveći tehnički rizik.

**Faza 2: prva verzija, deo po deo.** Svaki deo prolazi ceo tok (baza → API → ekran):
1. **Katalog sa test podacima (urađeno 24. 11. 2026):** EF Core i prva migracija, probni proizvodi, `GET /api/proizvodi`, CORS samo u razvoju, stranica `/proizvodi` sa pretragom, sekcija na početnoj sa uzorcima materijala, ručni redosled proizvoda, futer sa pravim proizvodima, stranica proizvoda.
2. **Obračun cene (urađeno 1. 12. 2026):** API sa testovima i kalkulator na stranici proizvoda.
3. Slanje fajla i osnovna provera.
4. Korpa i porudžbina sa pouzećem i predračunom, i mejlovi.
5. Admin: prijava, lista, detalj, status sa automatskim mejlovima.
6. Stranica statusa i slanje ispravljenog fajla preko linka.
7. Kartično plaćanje, prvo u test okruženju banke.
8. Dizajner.
9. **Chatbot** (odluka 1. 12. 2026: tek kad se proizvod može poručiti do kraja i kad dizajner radi). Odgovara na pitanja o proizvodima, cenama i rokovima; cenu dobija od istog obračuna na serveru. Da li je uslov za puštanje sajta, još nije odlučeno.
10. Sadržajne i pravne stranice i osnove SEO-a.
11. Puštanje sajta (frontend, API i baza na Hetzner VPS-u iza Nginx-a; odluka od 22. 11. 2026, Dreamweb se za sajt ne koristi).

**Uslovi za puštanje:** sve iz V1 radi, uneto je prave cene, pravne stranice su gotove, odlučene su granice DPI i dozvoljeni formati fajlova, a animacije imaju dugme za pauzu (vidi [dizajn.md](dizajn.md), deo 12). Oznaka probne cene je uklonjena (pretraga `PRIKAZI_PROBNU_CENU` u `frontend` ne vraća ništa), a `BUILD_API_URL` u `app/proizvodi/[slug]/page.tsx` pokazuje na produkcioni API. Kartica nije uslov.

**Faza 3 (V2):** AI u dizajneru, dublja provera PDF-a, izmena cena u adminu, šabloni, galerija i ocene. **Kasnije:** Promobox, kurirska integracija, kupčevi nalozi, interna aplikacija, Next.js koji radi na serveru.

## 9. Odgovori tate i poslovna pravila (18. 11. 2026)

**Podaci firme** (futer, „Ko stoji iza“, Uslovi kupovine): DARKO ĐOKIĆ PR, SAMOSTALNA ZANATSKA USLUŽNA RADNJA GRAFO-DIZAJN JAGODINA, Narodnog fronta 40, 35000 Jagodina. PIB 105812010, matični broj 61923306. Osnovano 1. 11. 2008. Pišemo „od 2008.“; nema dokaza za raniji početak, pa nikad „20+ godina“.

| Tema | Odgovor | Posledica |
|---|---|---|
| Banka | Intesa; ugovor ne može odmah | Kartica nije uslov za puštanje; uključuje se kad banka odobri |
| PDV | Paušalac, nije u sistemu PDV-a | Cene su bez PDV-a (provereno, vidi dole) |
| Rok izrade | 2 do 3 radna dana | Piše na svakom proizvodu; ekspres izrade nema |
| Dostava | Lično preuzimanje u Jagodini; kurirske službe još nema; dostavu plaća naručilac | Dostava nije u ceni; u porudžbini je izbor „Dostava“ ili „Lično preuzimanje“ |
| Garancija | „Ako je greška naša, štampamo ponovo“ | Ide u Uslove kupovine. „Greška naša“ treba tačno definisati: ako je kupac odobrio pregled fajla, odgovornost za sadržaj je njegova. Zato je važno „Pregledao sam i odobravam štampu“ |
| Dizajn za kupce | Ne radi se | Opcija „Treba mi dizajn“ otpada |
| Fajl | Obavezan; porudžbina bez njega ne postoji | Stavka ulazi u korpu tek sa fajlom ili dizajnom. „Naša kontrola“ je automatska provera koja mora da prođe pre slanja; zaposleni i dalje pregleda pre štampe (deo 5) |
| Fotografije | Snima tata | Spisak snimaka je u [dizajn.md](dizajn.md) |
| Uslovi kupovine, Politika privatnosti | Kasnije | Nisu potrebni za izgled, ali jesu uslov za puštanje i banka ih traži |

### Fiskalna kasa i PDV (provereno 18. 11. 2026, izvori su stručni članci knjigovođa)

- **Fiskalizacija važi.** Ko prodaje robu fizičkim licima (promet na malo) mora da izdaje fiskalne račune, i prodaja preko interneta nije izuzeta. Način plaćanja ne menja stvar, pa važi i za pouzeće i za uplatu na račun. Paušalni status sam po sebi ne oslobađa od kase.
- **Ali to ne znači ulazak u PDV.** Paušalac van sistema PDV-a izdaje fiskalne račune sa oznakom poreza „A“ (0%). U PDV se ulazi kad promet pređe 8 miliona dinara u 12 meseci, ili dobrovoljno. Paušal se gubi već preko 6 miliona dinara, a ulazak u PDV automatski prekida paušal.
- **Prodaja firmama** nije promet na malo; za nju se izdaje faktura. Zato u porudžbini biramo „fizičko lice“ ili „firma“ (sa PIB-om).
- **Ko izdaje račun:** prodavac, ne kurir. Za pouzeće se u praksi izdaje kad se paket preda kuriru ili elektronski. Za plaćanje unapred izdaje se avansni pa konačan račun, ili jedan ako se roba šalje istog dana. Ovo je tumačenje iz stručnih članaka; Poreska uprava nema posebno pravilo za pouzeće.
- **Posledice za sajt:** jedna cena, bez PDV-a. Fiskalne račune u V1 izdaje štamparija van sajta, svojim programom, i šalje ih elektronski. Ako knjigovođa kaže da to ne ide, u adminu dodajemo polje „fiskalni račun izdat“.

## 10. Pravne stvari (proveriti sa pravnikom, knjigovođom i bankom pre puštanja sajta)

- Na sajtu moraju da stoje podaci o prodavcu (poslovno ime, adresa, matični broj, PIB, telefon i mejl), a cene u dinarima (Zakon o elektronskoj trgovini).
- Potrebni su Uslovi kupovine, postupak reklamacije i Politika privatnosti, koja pokriva podatke kupaca i njihove fajlove.
- **Za kartice** banka obično traži logotipe kartica i programa 3D Secure, izjavu da se plaća u dinarima, izjavu o zaštiti podataka o kartici, pravila povraćaja i reklamacija, uslove dostave i podatke firme. Tačan spisak daje banka, koja i proverava sajt pre puštanja.
- **Pravo na odustanak:** u EU proizvodi rađeni po meri kupca nemaju pravo na odustanak, i verovatno je tako i kod nas. Proveriti važeći Zakon o zaštiti potrošača.
- **Fiskalni računi i e-fakture (SEF)** u V1 ostaju van sajta; potvrditi sa knjigovođom.
- Ako ne koristimo kolačiće za praćenje, verovatno ne treba ni baner za kolačiće. Proveriti.

**Pitanja za knjigovođu:** (1) da li je dovoljna kasa koju štamparija već ima u prodavnici, ili je za internet prodaju potrebno posebno prodajno mesto; (2) kada tačno izdati račun za pouzeće i za predračun; (3) da li račun smemo da šaljemo mejlom; (4) kako izdajemo fakture firmama; (5) da li ovakva prodaja može da dovede promet blizu 6 miliona dinara godišnje, kada paušal prestaje.

## 11. Otvoreno (jedna lista)

**Čeka Veljka:**
1. Fontovi u dizajneru i ćirilica.

**Čeka tatu (provera fajla, 8. 12. 2026):** da li vizitka sa 3 mm prepusta (96 × 56 mm) može normalno da se odštampa i iseče; od 10 fajlova kupaca koliko je PDF ili AI; da li je RGB na velikom formatu stvarno problem; po jedan pravi PSD, TIFF i PDF pripremljen za štampu, za probu čitanja.

**Čeka tatu:** koja su najčešća tri problema sa fajlovima koje kupci šalju; provera pragova rezolucije iz dela 5.3 probnom štampom; ispravka PDF šablona za flajer A6 (na crtežu piše 108 mm širine sa prepustom umesto 111 mm); popularne mere za svaki proizvod po m² (npr. 100 × 70 cm za izlog); dodaci po proizvodu, da li se naplaćuju procentom ili po komadu/dužini (ringle, podramnik) i da li je podramnik uključen u cenu platna; posle koliko dana se porudžbina otkazuje ako kupac ne pošalje ispravljen fajl; rok izrade po proizvodu (pretpostavka: 2 do 3 radna dana za sve); Uslovi kupovine i Politika privatnosti (pišu pravnik ili knjigovođa).

**Čeka knjigovođu:** pet pitanja iz dela 10.

**Šema baze:** otvorena pitanja su u [sema-baze.md](../backend/baza/sema-baze.md), deo „Otvoreno“. Novo (24. 11. 2026): gde stoje popularne mere proizvoda po m² (verovatno nova tabela uz `Proizvodi`, kao `Sirine`); odlučujemo kad dođemo do stranice proizvoda.

**Tehnika, kasnije:** ograničenja veličine fajla u Nginx-u i Kestrel-u i traka napretka u browseru; pouzdan servis za slanje mejlova i podešen domen (SPF, DKIM), jer je mejl glavni kanal; gde se čuva dizajn iz dizajnera za kasniju izmenu i kako postaje PDF za štampu.

## 12. Kasnije: AI generisanje slika (posle V1, u dizajneru)

Kupac u dizajneru opiše sliku, naš .NET API pozove servis za slike (OpenAI, Google, Black Forest Labs), kupac bira jednu od dobijenih slika, a ona prolazi istu proveru rezolucije kao svaki fajl. API ključ postoji samo na serveru. Servis biramo tek tada, jer se cene i modeli menjaju svakih nekoliko meseci. Najveći rizici: troškovi (botovi, pa ograničenje broja slika po kupcu i danu), tekst unutar AI slike ume da bude pogrešno napisan (tekst se dodaje u dizajneru kao pravi tekst), RGB boje u štampi ispadaju tuplje, i tuđi logoi. **Predlog za prvu AI funkciju:** AI uvećanje premale slike („Vaša slika je premala za 2 m. Uvećajte je za X dinara.“), jer rešava najčešći problem velikog formata bez ikakve prepiske. Cene i detalji su u [arhiva/istrazivanje.md](arhiva/istrazivanje.md).
