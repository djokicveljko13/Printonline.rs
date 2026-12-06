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

## 2. Gde smo (3. 12. 2026)

**Urađeno:**
- Šema baze (10 tabela). U bazi su tabele kataloga (`Kategorije`, `Proizvodi`, `CenovniRazredi`, `Dodaci`) sa probnim podacima: 15 proizvoda, izmišljene cene i dodaci. Migracije: `KatalogProizvoda`, `DodatRedosledPrikazaProizvoda`, `DodaciProizvoda`.
- Backend: EF Core, `GET /api/proizvodi` (aktivni proizvodi po `RedosledPrikaza`, sa cenom „od“) i `GET /api/proizvodi/{slug}` (sa dodacima), CORS samo u razvoju.
- Obračun cene na serveru (1. 12. 2026): `Pricing/ObracunCene.cs` (po komadu, po m² po meri kupca, dodaci, zaokruživanje) i `GET /api/proizvodi/{slug}/cena?kolicina=` ili `?sirinaCm=&visinaCm=`, uz `&dodatak=`. Pokriveno sa 20 xUnit testova (`backend/PrintOnline.Api.Tests`).
- Frontend: header sa pretragom, futer, uvod sa znakom P; početna sa nižim prvim ekranom (naslov, tekst o Grafo dizajnu, špil tabaka) i sekcijom „Na čemu štampamo“, gde je svaki proizvod uzorak materijala; `/proizvodi` sa pretragom; stranica proizvoda `/proizvodi/[slug]` (opis ugrađen pri build-u, cena iz API-ja u browseru). Lint i build prolaze.

- Kalkulator na stranici proizvoda (1. 12. 2026): `components/PriceCalculator.tsx` (tiraži, mere, dodaci); ukupnu cenu uvek računa server, uživo (400 ms posle poslednjeg kucanja, zaštita od zastarelog odgovora). „Dodaj u korpu“ dolazi sa korpom.
- shadcn/ui postavljen (1. 12. 2026, Radix, obučen u naše boje i fontove; vidi `dizajn.md`, deo 5); za sada se koristi samo Checkbox (dodaci u kalkulatoru).
- Redizajn celog sajta na platnu za dizajn (3. 12. 2026); Veljko ga je odobrio kao dizajn po kome radimo (`dizajn.md`, vrh dokumenta).

**Sledeće:** izrada redizajna u kodu, celinu po celinu, uz pregled posle svake. Predlog redosleda: (1) tokeni (boje i uglovi sa table „Dizajn sistem“), (2) zaglavlje i futer, (3) stranica proizvoda, (4) početna.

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

## 5. Automatska provera fajla

Deo onoga što radi profesionalna provera pre štampe radimo i mi, besplatnim alatima na .NET serveru. Za tatu je važno da provera odmah posle slanja hvata većinu problema pre porudžbine, da bude manje prepiske.

| Provera | JPG, PNG, TIFF, PSD | PDF | AI, EPS |
|---|---|---|---|
| Pravi tip fajla (po prvim bajtovima, ne po ekstenziji) | V1 | V1 | V1 |
| Dimenzije u pikselima i efektivni DPI na naručenoj veličini | V1 | V2 (slike unutar PDF-a) | ručno |
| Odnos stranica: da li će slika biti isečena ili ostaviti belu ivicu | V1 | V1 (veličina strane) | ručno |
| Boje: RGB, CMYK ili crno-belo, i ICC profil | V1 | V2 | ručno |
| Napust (bleed) | slike ga nemaju | V1 | ručno |
| Broj strana i ugrađeni fontovi | slike ih nemaju | V1 broj strana, V2 fontovi | ručno |

**Efektivni DPI** = širina slike u pikselima ÷ (širina otiska u cm ÷ 2,54). Primer: slika široka 4.000 px na ciradi širokoj 200 cm daje oko 51 DPI. To je dovoljno za ogradu koja se gleda iz daljine, ali ne i za platno u dnevnoj sobi.

**Polazni pragovi** (moje pretpostavke, konačne određuje tata jer poznaje svoje mašine; neka budu niske, da se dobar fajl ne odbije greškom):

| Proizvod | Cilj | Upozorenje ispod | Blokira ispod |
|---|---|---|---|
| Vizitke, flajeri | 300 DPI | 200 | 150 |
| Posteri A3 i A2 | 200 | 150 | 100 |
| Platno, foto-tapete, plakati, city light | 150 | 100 | 75 |
| Folije, perforirana folija, cirada | 100 | 50 | 40 |
| Bilbord | 50 | 20 | 15 |

**Pravila:**
- **Odluka 18. 11. 2026: porudžbina se ne može poslati dok fajl ne prođe automatsku proveru.** Provera ima dva nivoa. **Blokira** samo kad je fajl očigledno neupotrebljiv: pogrešan ili oštećen tip, prevelik fajl ili broj piksela, rezolucija ispod najmanje granice ili dimenzije koje ne odgovaraju formatu. **Upozorava** u svemu ostalom (rezolucija ispod cilja, RGB umesto CMYK), i tada se porudžbina može poslati. Zaposleni i dalje pregleda svaki fajl pre štampe i može da vrati „Treba izmena fajla“.
- **Formati:** AI i EPS ne mogu automatski da se provere (treba poseban program, a to je i bezbednosni rizik). Predlog je da V1 prima JPG, PNG, TIFF, PDF i PSD (kupac AI i EPS izveze u PDF). **Čeka odluku** (deo 11); ovo menja raniju listu dozvoljenih formata iz šeme baze.
- **PDF u V1:** proveravamo veličinu strane, napust i broj strana, ali ne i rezoluciju slika unutar PDF-a (V2). PDF sa slikom niske rezolucije zato prolazi, a hvata ga zaposleni.
- RGB sam po sebi nije greška: kod solventne i UV štampe velikog formata RIP često bolje radi sa RGB-om, a za digitalnu presu se obično traži CMYK PDF. Pravilo za svaki proizvod određuje tata.
- Kupac vidi rezultat odmah i običnim jezikom („Slika je dovoljno oštra za 200 × 100 cm“ ili „Slika je premala; preporučujemo najmanje 7.900 × 3.950 px“). Zaposleni vidi isti izveštaj u adminu.
- Browser može odmah da pokaže dimenzije i odnos stranica slike, ali **važeća provera je uvek na serveru**.

**Tehnika (predlog; detalje biramo u implementaciji):**
- Slike: **Magick.NET** (Apache 2.0) čita dimenzije, DPI, boje i ICC profil i pravi sličice; za većinu provera dovoljno mu je zaglavlje fajla.
- PDF: biblioteka za čitanje PDF-a u .NET-u (npr. PdfPig) daje veličinu i broj strana u V1. Komercijalni alati (Enfocus PitStop, callas) su skupi i nisu nam potrebni.
- Bezbednost: biblioteke za obradu slika su česta meta napada („ImageTragick“, 2016). Puštamo samo dozvoljene formate, proveravamo prve bajtove, ograničavamo veličinu fajla i broj piksela, obradi dajemo vremensko ograničenje i redovno ažuriramo biblioteku.

## 6. Tok podataka

- **Katalog:** browser traži listu od API-ja → API čita proizvode iz baze → JSON → React prikazuje kartice i filtrira po reči iz pretrage.
- **Cena:** izabrane opcije → API računa cenu iz baze (`decimal`) → prikaz.
- **Fajl:** browser → API proverava tip i veličinu, čuva fajl na disku van javnog foldera, upisuje ga u `Fajlovi` i pokreće automatsku proveru → izveštaj se vraća u browser.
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
1. **Katalog, pre backend koraka 1:** da li listu proizvoda sada čitamo u browseru, a opise ugrađujemo pri build-u tek za stranicu pojedinačnog proizvoda (za Google)? Predlog: da. (Veljko je tražio jednostavno objašnjenje, pa je ovo još otvoreno.)
2. Da li V1 prima samo JPG, PNG, TIFF, PDF i PSD (AI i EPS ne).
3. Granice DPI iz dela 5 (polazne su moje pretpostavke).
4. Fontovi u dizajneru i ćirilica.

**Čeka tatu:** popularne mere za svaki proizvod po m² (npr. 100 × 70 cm za izlog); najveća veličina fajla; dodaci po proizvodu, da li se naplaćuju procentom ili po komadu/dužini (ringle, podramnik) i da li je podramnik uključen u cenu platna; posle koliko dana se porudžbina otkazuje ako kupac ne pošalje ispravljen fajl; rok izrade po proizvodu (pretpostavka: 2 do 3 radna dana za sve); pragovi DPI; Uslovi kupovine i Politika privatnosti (pišu pravnik ili knjigovođa).

**Čeka knjigovođu:** pet pitanja iz dela 10.

**Šema baze:** otvorena pitanja su u [sema-baze.md](../backend/baza/sema-baze.md), deo „Otvoreno“. Novo (24. 11. 2026): gde stoje popularne mere proizvoda po m² (verovatno nova tabela uz `Proizvodi`, kao `Sirine`); odlučujemo kad dođemo do stranice proizvoda.

**Tehnika, kasnije:** ograničenja veličine fajla u Nginx-u i Kestrel-u i traka napretka u browseru; pouzdan servis za slanje mejlova i podešen domen (SPF, DKIM), jer je mejl glavni kanal; gde se čuva dizajn iz dizajnera za kasniju izmenu i kako postaje PDF za štampu.

## 12. Kasnije: AI generisanje slika (posle V1, u dizajneru)

Kupac u dizajneru opiše sliku, naš .NET API pozove servis za slike (OpenAI, Google, Black Forest Labs), kupac bira jednu od dobijenih slika, a ona prolazi istu proveru rezolucije kao svaki fajl. API ključ postoji samo na serveru. Servis biramo tek tada, jer se cene i modeli menjaju svakih nekoliko meseci. Najveći rizici: troškovi (botovi, pa ograničenje broja slika po kupcu i danu), tekst unutar AI slike ume da bude pogrešno napisan (tekst se dodaje u dizajneru kao pravi tekst), RGB boje u štampi ispadaju tuplje, i tuđi logoi. **Predlog za prvu AI funkciju:** AI uvećanje premale slike („Vaša slika je premala za 2 m. Uvećajte je za X dinara.“), jer rešava najčešći problem velikog formata bez ikakve prepiske. Cene i detalji su u [arhiva/istrazivanje.md](arhiva/istrazivanje.md).
