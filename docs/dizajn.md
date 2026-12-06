# Dizajn PrintOnline.rs

Pravac je **„Štamparska preciznost“**: jasnoća kao kod Shopify-a, vizuelni jezik iz štampe. Od 21. 11. 2026 važi i pravilo „pravi materijal“ (deo 1). Ovaj dokument opisuje samo važeće odluke; ono što je odbačeno je u delu 10. Šta se radi, a šta ne, vidi [plan-funkcionalnosti.md](plan-funkcionalnosti.md).

**Odobreni dizajn je na platnu (odluka 3. 12. 2026).** Veljko je potvrdio ceo dizajn na platnu za dizajn: https://claude.ai/artifact/Kry26wy1aTU5Wvk2Xf8BkC (privatno, vidi ga Veljko). To su početna, stranica proizvoda, prikaz na telefonu, dizajn sistem, zaglavlje i futer. Po tom dizajnu pravimo sajt, deo po deo; Figma ne treba. Kad se platno i ovaj dokument razlikuju (na primer uglovi od 4, 8 i 12 px i nove boje sa table „Dizajn sistem“), za izgled važi platno. Taj deo dokumenta prepravljamo kad ga napravimo u kodu. Ono što platno ne prikazuje važi kao do sada: zrno tamne površine, uvod sa znakom P, crteži uzoraka materijala (na platnu su pojednostavljeni, deo 7), pravila pristupačnosti i podaci o prodavcu u futeru, koje traži zakon.

## 1. Principi

- **Papir i mastilo:** ostatak sajta je na beloj podlozi, sa skoro crnim slovima i jednom bojom brenda, PrintOnline zelenom. Header i prvi ekran početne su tamna površina kao puna crna štampa, sa zrnom papira. CMYK služi samo kao potpis, u obliku tanke trake iznad futera.
- **Pravi materijal (21. 11. 2026):** sajt izgleda kao da je napravljen od materijala koje štampamo (uzor: relevovinco.com). Senka, tekstura i prelaz boje dozvoljeni su samo kad imitiraju pravi materijal ili svetlo (list na podlozi, zrno papira, tkanje cirade, svetlo vitrine), **nikad kao ukras** (senka ispod svake kartice, gradijent u boji). Od tog sajta ne preuzimamo parole, braon paletu, font ni skrol biblioteke.
- **Tipografija nosi dizajn:** krupni naslovi, a cene, mere i gramature poravnate kao u tehničkom listu.
- **Mreža i linije:** stroga mreža, tanke linije od 1 px između delova, mali uglovi (2 do 4 px) umesto pilula.
- **Oznake za sečenje kao potpis:** stoje u uglovima tabaka i fotografija. U pregledu fajla iste oznake stvarno pokazuju rez i napust, pa su ukras i alat ista stvar.
- **Prave fotografije proizvoda** (spisak snimaka u delu 8).
- **Tekst bez slogana i bez nabrajanja tvrdnji:** na vrhu početne je naslov „Štampa po meri je moguća i na klik.“, a ispod njega Veljkov tekst o tome ko stoji iza sajta (deo 6, odluka 23. 11. 2026). Tekst piše kao čovek koji priča; kad Veljko da tekst, koristi se tačno kako je napisao. Brojevi umesto prideva važe tamo gde pišemo podatke („Širina do 160 cm“).
- **Jednostavnost:** jedna glavna radnja po ekranu. Sve opcije proizvoda su na jednom ekranu, bez čarobnjaka u pet koraka. Poruke o greškama su na srpskom, pored polja.

## 2. Tipografija

**Naslovi i cene:** Titillium Web 700 (podnaslovi 600). **Tekst:** IBM Plex Sans 400 (i 600). U `next/font` je `subsets: ["latin", "latin-ext"]` (latin-ext sadrži č, ć, š, ž, đ).

| Element | Telefon | Računar | Font |
|---|---|---|---|
| Naslov stranice (H1) | 32/36 px | 48/52 px, od 1280 px širine 60/64 px | Titillium Web 700 |
| Naslov sekcije (H2) | 28/32 | 40/44 | Titillium Web 700 |
| Podnaslov (H3) | 20/26 | 24/30 | Titillium Web 600 |
| Tekst | 16/24 | 17/26 | IBM Plex Sans 400 |
| Sitan tekst | 14/20 | 14/20 | IBM Plex Sans 400 |
| Glavna cena na proizvodu | 28/32 | 36/40 | Titillium Web 700 |
| Tabela tiraža, mere, gramature | 14/20 | 14/20 | IBM Plex Sans 400, brojevi poravnati udesno |

Izbegavamo fontove koji se najčešće vide na AI sajtovima: Inter, Geist, Plus Jakarta Sans, Space Grotesk, DM Sans i Poppins. IBM Plex Mono za cene je isproban i odbačen (izgleda kao pisaća mašina), kao i debljina 900 za naslove (preteška). Veljku se dopao Titillium Web; minusi koje sam rekao (mnogi ga vezuju za mts, duži tekst se teže čita) rešeni su tako što je on samo za naslove.

## 3. Boje

Tokeni su u [globals.css](../frontend/app/globals.css) (`@theme`); Tailwind od svakog pravi klase (`text-ink`, `bg-surface`…).

| Token | Vrednost | Upotreba |
|---|---|---|
| `paper` | #FFFFFF | podloga |
| `surface` | #F4F4F2 | trake i polja (neutralno, ne krem) |
| `line` | #DEDED9 | linije i okviri |
| `ink` | #121212 | tekst |
| `ink-muted` | #5A5A55 | sporedni tekst (kontrast 6,9:1) |
| `brand` | #0B7A3E | glavno dugme i linkovi (beli tekst, kontrast 5,4:1) |
| `brand-light` | #45C97C | samo tekst na tamnoj podlozi (kontrast oko 8,6:1) |
| tamna površina | #151515 | header i prvi ekran (klasa `ink-surface`), sa zrnom papira |
| `print-cyan`, `print-magenta`, `print-yellow` | #00AEEF, #EC008C, #FFF200 | samo CMYK traka u futeru (crna je `ink`) |
| upozorenje, greška | oker, crvena | samo poruke provere i formi (još nisu u kodu) |

## 4. Logo i uvod

- Pun logo (znak P sa zelenom tačkom + „Print Online“, „Online“ zelen) je `frontend/public/printonline-logo-belo.svg`: za favicon, mejlove i društvene mreže.
- **Header** koristi samo natpis (`printonline-wordmark-white.svg`), a ispod njega sitno „by Grafo dizajn“.
- **Uvod pri otvaranju sajta** (`SiteIntro.tsx`, čist CSS, tačno 1 s): na tamnoj podlozi se znak P iscrta kao da ga seče ploter, zelena tačka „kapne“ u sredinu, pa sve izbledi. Prikazuje se pri svakom punom učitavanju, ne pri prelasku između stranica, i nema ga kad su na uređaju isključene animacije. Veljko ga je odobrio: „Brutalno“ (u njegovom govoru: odlično).
- Favicon je još Next-ov podrazumevani (`app/favicon.ico`); treba ga zameniti znakom.

## 5. Komponente i ponašanje

- **Header:** tamna traka sa zrnom. Logo, polje za pretragu sa dugmetom „Traži“ (belo polje, zeleno dugme), linkovi „Proizvodi“ i „Kako poručiti“ i korpa (broj stavki dolazi sa korpom). Na telefonu je pretraga u drugom redu, a linkovi su u meniju („Meni“/„Zatvori“). Bez telefona i bez kategorija.
  - **Red sa proizvodima (odluka 3. 12. 2026):** ispod tamne trake su redom „Svi proizvodi“, PVC folije, Cerada, Slikarsko platno, Fototapete, pa ostali proizvodi koje imamo (perforirana folija, stikeri, city light, bilbord, roll up, plakati, vizit karte, flajeri). To su prečice do proizvoda, a ne kategorije. Navigacija po nameni je odbačena (deo 10). Predlog, još neodlučen: na telefonu su ovi linkovi u meniju.
- **Pretraga:** obična forma, Enter ili „Traži“ otvara `/proizvodi?pretraga=…`.
- **Futer:** CMYK traka, kolone Proizvodi, Pomoć, Kupovina i Grafo dizajn, podaci o prodavcu i napomena o plaćanju. **Kolona „Proizvodi“ (odluka 3. 12. 2026)** ima isti spisak kao red sa proizvodima u headeru, u dve kolone: prvo „Svi proizvodi“, pa proizvodi, a na kraju „Dizajner“.
- **Dugmad:** jedno glavno (puno zeleno), jedno sporedno (samo okvir) i link. Ista radnja svuda izgleda isto.
- **Kartica proizvoda:** slika uvek iste razmere (na početnoj uzorak materijala, u katalogu fotografija 4:3), naziv, jedna rečenica o tome za šta služi, cena „od“ sa jedinicom i jedno dugme.
- **Stranica proizvoda:** levo fotografije, desno konfigurator koji ostaje vidljiv pri skrolovanju. Na telefonu su cena i „Dodaj u korpu“ u traci na dnu ekrana. Na platnu je i kartica „Recenzije“; recenzije su po planu za V2 (plan, deo 8, faza 3), pa ih u V1 nema dok Veljko ne odluči drugačije. Odakle dolaze specifikacija i popularne mere (baza) odlučujemo kad pravimo ovu stranicu.
- **Forme:** naziv polja iznad polja, velike površine za dodir, a kad kupac pogreši, ništa se ne briše.
- **Pristupačnost bez ARIA atributa** (Veljko ih ne želi dok uči): pravi HTML elementi (`button`, `label`, `nav`, `fieldset`), kontrast najmanje 4,5:1, vidljiv fokus (na tamnoj površini svetlozelen) i rad tastaturom. Status se nikad ne prikazuje samo bojom, uvek i tekstom. **Izuzetak (1. 12. 2026):** u komponentama koje kopira shadcn/ui (`components/ui/`) ARIA ostaje, jer ih Radix koristi za ponašanje; u našim komponentama je i dalje ne pišemo.
- **shadcn/ui (odluka 1. 12. 2026):** koristimo ga zbog ponašanja (dijalozi, fioka za korpu, polja, izbor), uvek obučenog u naše boje i fontove iz ovog dokumenta, nikad u podrazumevanom shadcn izgledu.
- **Pokret:** skoro ga nema. Izuzeci se svi gase kad su na uređaju isključene animacije, a prva četiri su samo CSS:
  - animacija porudžbine kao špil tabaka (deo 6);
  - tekst ispod naslova koji se jednom, pri učitavanju, otkrije red po red, i potez markera ispod „Grafo dizajn“ (deo 6);
  - svetlo koje sporo prelazi preko tamne podloge;
  - hover na karticama i uzorcima materijala (kartica se malo podigne i dobije senku) i uvod sa znakom P;
  - folija koja se odlepi sa naslova kataloga (odluka 3. 12. 2026, deo 6), jedina animacija vezana za skrol. Način izrade u kodu biramo kad dođemo do početne.
  Animacije samo ostavljaju utisak: brze su i nikad ne usporavaju kupovinu (Veljko, 3. 12. 2026).
  Zamućenje pri skrolu i „lepljenje“ (scroll snap) su ukinuti 22. 11. 2026: prejaki za prodavnicu, gde kupac treba odmah da vidi proizvode i skroluje slobodno.
  Bez zaključanog skrola.

## 6. Početna: raspored

Početna na platnu (tabla „Početna“, odobrena 3. 12. 2026) ide ovim redom: header, prvi ekran sa kalkulatorom „Koliko košta?“, „Kako do otiska?“, folija i „Na čemu štampamo“, „Ko stoji iza“, „Imate gotov fajl?“ i „Nemate dizajn?“, pa futer. Ispod su delovi koje je Veljko potvrdio i rečima.

1. **Header** (deo 5).
2. **Prvi ekran (po platnu, odluka 3. 12. 2026):** levo ostaju naslov i Veljkov tekst, ispod njih su dugmad „Pogledaj sve proizvode“ i „Kako poručiti“, a desno je umesto špila kalkulator „Koliko košta?“ (proizvod, širina i visina; cenu računa server). Opis ispod je sadašnji kod i prepravljamo ga kad pravimo početnu. Špila na platnu nema; šta biva sa njim odlučujemo tada (predlog: animacija ide na stranicu „Kako poručiti“, jer pokazuje baš to).
   Sadašnji prvi ekran je na tamnoj površini, visok koliko mu treba sadržaj, pa se ispod njega već vide uzorci materijala (odluka 23. 11. 2026; link „Proizvodi ↓“ se uklanja): levo naslov „Štampa po meri je moguća i na klik.“ (krupno, „klik“ i tačka su `brand-light`; tačka ostaje), desno **animacija porudžbine**.
   - Ispod naslova, manjim slovima (18/28), Veljkov tekst: „PrintOnline donosi iskustvo štamparije Grafo dizajn, koja od 2008. godine pruža usluge štampe različitih formata, sada dostupne i online.“ Tekst se pri učitavanju otkriva red po red (reči izlaze iza nevidljive maske, odozdo), a zatim zelen potez markera podvuče „Grafo dizajn“. Bez animacija na uređaju tekst i potez odmah stoje. Na sajtu animacija kreće posle uvoda sa znakom P.
   - Animacija je špil od 4 tabaka, po jedan za svaku scenu: (1) dimenzije se kucaju i odmah se vidi cena, (2) fajl se otprema i prolazi proveru, (3) „Dodaj u korpu“, (4) unos podataka i „Poruči“. Primer: PVC folija 150 × 100 cm, slika izloga cvećare, probna cena 1.950 RSD.
   - Scena traje 3,2 s. Kad se završi, gornji tabak samo izbledi uz mali pomak, sledeći dođe napred, a onaj što je otišao vraća se nevidljiv na dno. Namerno je jedva primetno: Veljko je dva puta tražio da prelazi budu manje upadljivi. Nema trake sa vremenom; rečenica scene stoji na samom tabaku.
   - Scene su slika postupka, a ne prava forma, zato u njima nema `<input>` ni `<button>`. Svi podaci su izmišljen primer, označen „probna cena“.
3. **„Kako do otiska?“ (odluka 3. 12. 2026):** bela sekcija ispod prvog ekrana, poravnata sa ostatkom sadržaja i složena kao prelom štampanog kataloga: uvod u levoj trećini, tri reda u desne dve trećine. Tekst je Veljkov i koristi se tačno ovako:
   - levo: naslov „Kako do otiska?“ (H2, najveći element sekcije), tekst „Izaberite šta štampate, unesite mere ili tiraž i pošaljite fajl. Ako još nemate dizajn, možete ga napraviti na sajtu.“ i zeleni link „Kako poručiti →“;
   - desno: tri reda, svaki sa podebljanim nazivom i objašnjenjem pored njega: „Cena odmah“ (Čim unesete mere ili izaberete tiraž, vidite koliko štampa košta.), „Dve provere fajla“ (Prva provera je automatska. Pre štampe vaš fajl pregleda i neko iz naše štamparije.) i „Izrada za 2–3 radna dana“ (Kada završimo štampu, porudžbinu šaljemo kurirskom službom.);
   - redove dele tanke linije `line`; nema sive podloge, kartica ni ikonica;
   - na telefonu prvo uvod, pa redovi, a objašnjenje stoji odmah ispod naziva.
4. **Folija iznad kataloga (odluka 3. 12. 2026):** široka traka u boji `brand`, kao komad samolepljive folije prazne površine (pravilo „pravi materijal“, deo 1). Gornji desni ćošak je već malo odignut: vidi se svetlija poleđina i uska senka ispod pregiba. Traka pokriva pravi naslov „Na čemu štampamo“, koji je u stranici od početka i postoji samo jednom.
   - Dok kupac skroluje naniže, ćošak se podiže i folija se dijagonalno odlepljuje ka levoj ivici, a ispod nje se otkriva naslov. Pokret prati skrol: kad kupac stane, stane i folija; kad skroluje nagore, folija se ponovo zalepi.
   - Ceo prelaz traje dok vrh trake pređe od 85% do 55% visine ekrana: na telefonu oko 250 px, jedan kratak potez prstom. Bez zaključavanja stranice, fotografija, videa i slogana.
   - Na kraju ostaje mali zavrnut komad folije u donjem levom uglu, van teksta. Kad su na uređaju isključene animacije, to krajnje stanje se prikazuje odmah.
   - Folija pokriva samo red sa naslovom, nikad proizvode, cene ni dugmad, i ništa na stranici se ne pomera. Kad tastatura dođe do linka ispod folije, folija se odmah skloni.
5. **„Na čemu štampamo“:** svi proizvodi zajedno, bez kategorija, svaki kao uzorak materijala (deo 7), na podlozi od papira, bez uvodnog pasusa ispod naslova. Podaci dolaze iz API-ja. Redosled se bira ručno: nova kolona `RedosledPrikaza` u tabeli `Proizvodi` (odluka 23. 11. 2026), prvo folije, a flajeri na kraju u nizu A6, A5, A4. Prvi proizvodi su odmah ispod naslova.
6. **Ko stoji iza** (jedna sekcija) i **Česta pitanja**: još nisu napravljeni.
7. **Futer.**

## 7. Uzorci materijala

Svaki proizvod je uzorak nacrtan u CSS-u i SVG-u koji pokazuje svoju osobinu, u udubljenju („plitica“) sa zrnom papira, a ispod su naziv običnim slovima (velika bi „150 g“ pretvorila u „150 G“), čemu služi, cena „od“ sa jedinicom („po m²“, „za 100 kom“), „probna cena“ i veće „Izaberi →“. U sajtu su od 24. 11. 2026 (kartice na početnoj i na `/proizvodi`); prototipovi su obrisani. Veljko: „možda ćemo srediti malo više ove uzorke“, pa su doterivanja očekivana.

Hover efekti rade samo uz miš i ako animacije nisu isključene; na telefonu uzorak stoji u svom najboljem stanju. Uzorak se bira po slugu proizvoda, a proizvod bez crteža dobija praznu pliticu.

- **PVC folija, sjaj:** grafika cvećare „Lala“ na staklu izloga; sjaj stoji stalno, odsjaj prelazi preko na hover.
- **PVC folija, mat:** meni kafeterije „Zrno“ na zidu, bez sjaja; na hover samo meka mrlja svetla.
- **Perforirana (one vision):** zadnje staklo vozila „Picerija Ognjište“ sa pravim rupicama; na hover „pogled iznutra“ (crna poleđina, ulica kroz rupice).
- **Cerada:** tkanje, ojačana ivica, ringle vezane za ogradu; na hover je njiše vetar.
- **Slikarsko platno:** tkanje; na hover se okrene i pokaže bok gde se slika nastavlja preko rama (pitanje za tatu: da li platno ide na ram, deo 11 plana).
- **Fototapeta:** pejzaž u četiri trake na zidu sa biljkom; na hover se poslednja traka lepi.
- **City light poster:** tamna plitica i vitrina koja svetli, jače na hover.
- **Bilbord na bluebacku:** plakat iz delova; odlepljen ugao pokazuje plavu poleđinu, na hover se odlepi više.
- **Stikeri:** tabak sa nalepnicama isečenim po konturi; na hover se zvezda odlepi i ostavi trag.
- **Roll up:** baner na postolju; na hover se uvuče u kasetu.
- **Plakat A3:** visi na čiodi; na hover se zaljulja.
- **Vizit karte:** mali špil, gornja karta se podigne na hover.
- **Flajeri A6, A5, A4:** isti flajer u svom formatu, sa isprekidanim obrisima većih formata i merom u uglu; na hover se podigne.

## 8. Fotografije: spisak snimaka (jedan dan snimanja, isto svetlo; snima tata)

- **Proizvodi u studiju (najvažnije):** neutralna siva podloga; vizitke, flajeri A6, A5 i A4, poster, roll up, uzorci folija (sjajna, mat i perforirana uz svetlo), detalj cirade sa ringlama, ivica platna na podramniku, spoj foto-tapete, osvetljen city light, blueback.
- **Na terenu:** izlog sa folijom, vozilo, cirada na ogradi, bilbord.
- **Radionica i tim**, samo za „Ko stoji iza“: veliki format dok izlazi rolna, ploter, tim.

Statički export nema automatsku optimizaciju slika, pa fotografije unapred pripremamo u nekoliko veličina.

## 9. Kontrolna lista „da ne izgleda kao AI“

- **Ne koristimo:** ljubičaste i plave gradijente, staklo i zamućenje kao ukras, Inter, emoji kao ikonice, AI fotografije, pilule i jako zaobljene uglove, tri iste kartice sa ikonicom u krugu, male zelene natpise velikim slovima iznad svakog naslova, opšte naslove i slogane, izmišljene brojeve („1000+ zadovoljnih“), „Super ponuda!“ na svemu i slajdere.
- **Koristimo:** prave fotografije, konkretne brojeve, jednu boju brenda, mrežu i linije, tipografiju kao glavni element i pravi tekst od prve verzije, bez „lorem ipsum“ teksta.

## 10. Odbačeno (da se ne vraća)

- Zelena rezna podloga sa mrežom i lenjirom na prvom ekranu („glupa“, 21. 11. 2026).
- Naslovi „Štampa po meri. Cena odmah.“ i „Vaše ideje. Odštampane.“ (AI ton) i traka sa činjenicama (rok, preuzimanje, pouzeće) na vrhu.
- Trake na početnoj (23. 11. 2026): pokretne trake sa tvrdnjama („15+ godina iskustva“, „najveći izbor folija i formata na tržištu“) i traka kao rolna iz štampača. „Najveći izbor“ ne možemo da dokažemo, a stranica ga sama obara (15 proizvoda); godinu pišemo „od 2008.“. Pokretni tekst bi se sa špilom borio za pažnju.
- „Kako poručiti“ u 4 numerisana koraka (zamenila ga je animacija porudžbine).
- Kategorije u headeru i na početnoj (vraćaju se kad stigne više proizvoda).
- Dve boje za istu radnju, prekidač „Svetao/Taman“, „Ili pozovite 064…“ kao glavna radnja, 17 proizvoda u jednoj mreži.
- Skrol biblioteke (GSAP, Lenis) i zaključan skrol.
- Tri varijante početne od 1. 12. 2026 („ne sviđa mi se nijedna“): (A) svetao prvi ekran sa tri uzorka kao listovima na stolu i dugmadima „Izaberi proizvod“ / „Kako poručiti“; (B) isti raspored na tamnom prvom ekranu; (C) sadašnji tamni ekran sa špilom, uz ista dugmad. Sve tri su imale i skoro belu podlogu ispod „Na čemu štampamo“. Novi dizajn je na platnu za dizajn, odobren 3. 12. 2026 (vrh dokumenta).
- Navigacija po nameni („Izlog i vozila“, „Spoljna reklama“, „Zid i enterijer“, „Sajam i prodaja“) i sekcija „Šta vam treba?“ sa tim grupama na početnoj (3. 12. 2026). Umesto nje je red sa proizvodima u headeru (deo 5).

## 11. Gde je šta u kodu

| Fajl | Odgovornost |
|---|---|
| [frontend/app/globals.css](../frontend/app/globals.css) | tokeni boja i fontova; `.ink-surface` i `.hero-screen` (tamna površina sa zrnom, svetlo); `.deck-*` (špil) i `.anim-*` (pokret unutar scena); `.site-intro` i `.intro-*` (uvod) |
| [frontend/app/layout.tsx](../frontend/app/layout.tsx) | fontovi, `SiteIntro`, header i futer oko svake stranice |
| [frontend/app/page.tsx](../frontend/app/page.tsx) | početna: prvi ekran i sekcija proizvoda |
| [frontend/components/SiteHeader.tsx](../frontend/components/SiteHeader.tsx) | logo, pretraga, linkovi, meni za telefon |
| [frontend/components/SiteFooter.tsx](../frontend/components/SiteFooter.tsx) | futer |
| [frontend/components/SiteIntro.tsx](../frontend/components/SiteIntro.tsx) | uvod sa znakom P |
| [frontend/components/OrderAnimation.tsx](../frontend/components/OrderAnimation.tsx) | špil tabaka sa 4 scene |
| [frontend/components/HeroAbout.tsx](../frontend/components/HeroAbout.tsx) | tekst o Grafo dizajnu na prvom ekranu, otkriva se red po red (CSS: `.reveal-*`, `.about-marker`) |
| [frontend/components/MaterialSample.tsx](../frontend/components/MaterialSample.tsx) | plitica sa uzorkom materijala; crtež bira po slugu proizvoda, a proizvod bez crteža dobija praznu pliticu |
| [frontend/components/samples/](../frontend/components/samples/) | crteži uzoraka, jedan fajl po materijalu (flajeri dele `FlyerSample` sa formatom A6, A5 ili A4) |
| [frontend/app/samples.css](../frontend/app/samples.css) | izgled uzoraka i hover efekti (okidač je klasa `sample-card` na kartici); uvozi se u `layout.tsx` |

Ukrasni CSS (zrno, špil, uzorci, svetlo, senke) piše Claude, bez mentorskog objašnjavanja; Veljko piše strukturu (sekcije, kartice iz liste proizvoda preko `map`, linkove i podatke).

## 12. Pre puštanja sajta

- **Dugme za pauzu animacije** (WCAG 2.2.2: pokret koji traje duže od 5 s mora da može da se zaustavi): važi za špil tabaka i svetlo na prvom ekranu. Uz isključene animacije na uređaju prikazuje se mirna slika (prva scena). **Obavezno.**
- Zameniti favicon.
- Obrisati šablonske fajlove iz `frontend/public` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
- Proveriti kontrast i kontrolnu listu (deo 9) na telefonu širine 360 px, i dati sajt dvojici ili trojici stvarnih kupaca sa zadacima „Nađi cenu cirade 200 × 100 cm“ i „Dodaj 500 vizitki u korpu i dođi do plaćanja“. Ako to ne urade za manje od minut i bez pitanja, menjamo raspored.
