# Arhiva: istraživanje i izvori

Ovo je obrazloženje iza odluka u [plan-funkcionalnosti.md](../plan-funkcionalnosti.md) i [dizajn.md](../dizajn.md). Ne treba da se čita pri svakom radu; služi da se vidi zašto smo nešto odlučili. Istraživanje je rađeno novembra 2026.

## 1. Domaće štamparije

| Sajt | Šta rade dobro | Slabosti |
|---|---|---|
| digitalna-stampa.com (kalkulator) | kalkulator za veliki format po m², 9 materijala | cena u evrima, ne kaže da li je sa PDV-om, nejasna jedinica mere, „porudžbina“ je mejl sa CAPTCHA-om, nema slanja fajla |
| t-print.rs | širok asortiman, iskren FAQ, blog o pripremi fajla | nema kalkulatora, porudžbina ide preko upita, nema slanja fajla, greške u kucanju |
| webstamparija.rs | „od“ cene na početnoj, besplatna provera fajla, uputstvo za pripremu | fajl se šalje preko WeTransfer-a, piše „stranica u fazi testiranja“, greške u tekstu |
| dmtrade.rs (cenovnik) | javne cene po m², popust po ukupnoj površini, primeri računice | nema kalkulatora, cene bez PDV-a, nema zahteva za fajl, dva različita telefona |
| stamparija.sistemcd.rs | najbliže pravoj prodavnici: opcije, ekspres izrada za +1.000 RSD, upload do 32 MB, online dizajner, dizajn za +2.000 RSD | žargon (4/0, blindruk), meša engleski i srpski, cena stoji 0,00 dok ne klikneš, ne kaže da li je sa PDV-om |
| shprint.rs | jasne tabele cena po tiražu, piše da su cene bez PDV-a | sa stranice ne može da se poruči, kodovi 1/0 i 4/1 nisu objašnjeni, nigde ne piše valuta, zastareo izgled |
| alfastampa.rs | pouzeće, virman i kartica, besplatna dostava, cene sa PDV-om, šabloni | pretrpan meni, „Super ponuda!“ na svakom proizvodu, nema recenzija |

**Zaključak:** skoro niko ne nudi ceo tok (tačna cena odmah, slanje fajla, provera, plaćanje i porudžbina). Većina traži upit ili poziv, piše žargonom i ne kaže jasno PDV, rok i dostavu. Tu je naša prilika.

## 2. Strane platforme: šta vredi preuzeti

| Platforma | Šta preuzimamo, prilagođeno nama |
|---|---|
| Pixartprinting (IT) | besplatna automatska provera svakog fajla (dimenzije, rezolucija, fontovi, Pantone, broj strana) i posebna plaćena provera; kupac bira datum isporuke; paketi uzoraka |
| Helloprint (NL) | osnovna provera uz svaku porudžbinu i digitalni probni otisak na odobrenje; jasno piše šta provera ne pokriva (pravopis) |
| Signs.com (US) | veliki format: ponuđene ili svoje mere, cena se menja odmah, dorada (rub, ringlice) sa objašnjenjem, upozorenje kad se dve opcije isključuju, ocene kupaca uz proizvod |
| Vistaprint | dizajner sa šablonima; AI alat za logo (2026) daje fajlove spremne za štampu, što pokazuje kuda ide tržište |
| MOO (UK) | utisak kvaliteta kroz tipografiju i papir; jednostavno obećanje „ako nije dobro, ispravljamo“ |
| Photowall (foto-tapete) | kupac unese mere zida i pre porudžbine vidi koji deo slike staje na zid |
| Shopify prodavnice | predvidiva struktura; stranica proizvoda u dve kolone; porudžbina na jednoj strani (levo podaci, desno pregled i cena); znaci poverenja uz cenu. Shopify-jeva tema Horizon koristi Inter, a Dawn Assistant; po Interu se AI sajt najlakše prepozna, pa ga ne kopiramo. Od Shopify-a uzimamo raspored, hijerarhiju, prazan prostor i jedan stil dugmeta |

## 3. Stari PrintOnline (nikad pušten)

- Imao je isti asortiman velikog formata, što potvrđuje našu listu proizvoda.
- Nije imao cene, kalkulator ni slanje fajla. Plaćalo se uplatom na račun objavljen na sajtu, a uslovi su bili PDF.
- Lista proizvoda se ponavljala tri puta, a nazivi su se razlikovali („Perforirana PVC folija“ i „Perf. PVC folija“). Kod nas naziv dolazi iz baze, pa je svuda isti.
- Imao je slajder i tvrdnje bez dokaza („najniže cene“, „prva srpska onlajn štamparija“). Mi nemamo slajder i ne tvrdimo ništa što ne možemo da dokažemo.
- **Pouka:** proizvodi su bili dobri, ali je nedostajao tok kupovine. Upravo njega gradimo.

## 4. Veljkov prvobitni mockup (PDF): šta smo zadržali, a šta promenili

Zadržano: redosled sekcija (uvod → proizvodi → ko stoji iza → futer), cena na kartici uz cenu po komadu ili po m², sekcija „Iza PrintOnline-a stoji Grafo dizajn“ kao jedina takva, CMYK traka iznad futera, oznaka „probna cena“.

Promenjeno: AI fotografije (najjači znak AI dizajna), neon zelena i krem podloga i pilule (podrazumevani izgled alata koji generišu sajtove), dve boje za istu radnju, opšti naslov „Vaše ideje. Odštampane.“, 17 proizvoda u jednoj mreži, prekidač Svetao/Taman, „Ili pozovite 064…“ kao glavna radnja (suprotno tatinoj želji), korak „javljamo se i potvrđujemo cenu“ (cena je konačna već pri porudžbini).

## 5. AI generisanje slika: detalji (za fazu posle V1)

- **Cena (novembar 2026, okvirno):** od manje od 1 do oko 25 centi po slici, zavisno od modela i rezolucije. Najbolji modeli daju 4K sliku za oko 0,24 $. AI uvećanje slike 2 do 4 puta košta od oko 1 do nekoliko desetina centi.
- **Rezolucija:** modeli daju slike široke od 1.000 do 4.000 px. Slika od 4.096 px je dovoljna za oko 35 cm na 300 DPI, za oko 1 m na 100 DPI i za oko 3,5 m na 30 DPI. To pokriva vizitke, flajere, postere i bilbord, a za platno i foto-tapete treba uvećanje.
- **Zaštita:** ograničenje broja slika po kupcu i danu, zaštita od botova, uslovi korišćenja koji zabranjuju tuđe logoe i poznate ličnosti, servisni filteri i pregled zaposlenog pre štampe.

## 6. Izvori

Domaći sajtovi i stari PrintOnline:
- [Stari PrintOnline (nikad pušten)](https://grafodizajnjagodina.com/printonline/)
- [Grafo dizajn](https://grafodizajn.com/)
- [digitalna-stampa.com: kalkulator](https://www.digitalna-stampa.com/kalkulator/)
- [T-Print](https://t-print.rs/)
- [Webštamparija](https://webstamparija.rs/index.html)
- [DM Trade: cenovnik](https://dmtrade.rs/cenovnik-stampe/)
- [SistemCD: vizit karte](https://stamparija.sistemcd.rs/proizvod/vizitkarte/)
- [Šprint: vizit karte](https://www.shprint.rs/stampanje_10_vizit-karte)
- [Alfa štampa](https://www.alfastampa.rs/)

Strane platforme:
- [Pixartprinting: usluge](https://pixartprinting.co.uk/exclusive-services)
- [Pixartprinting: datum isporuke](https://support.pixartprinting.com/hc/en-us/articles/19338093114386-How-can-I-avoid-Delivery-Date-changes)
- [Helloprint: provera fajla](https://www.helloprint.com/en-us/artwork-check)
- [Signs.com: baneri](https://www.signs.com/banners/)
- [Vistaprint: AI Logomaker](https://www.vistaprint.com/news/vistaprint-launches-new-generative-ai-logomaker-turning-small-business-ideas-into-professional-print-ready-logos-in-minutes)
- [MOO Promise](https://www.moo.com/about/moo-promise)
- [Photowall: tapeta po meri](https://www.photowall.co.uk/diy/how-to-make-a-custom-wall-mural-for-your-home-article)
- [Shopify Horizon: podešavanja](https://craftshift.com/shopify-horizon-theme-hidden-settings-tips-2026/)
- [Shopify Dawn: podrazumevani fontovi](https://github.com/Shopify/dawn/blob/main/config/settings_data.json)
- [Shopify Horizon: podrazumevani fontovi](https://github.com/Shopify/horizon/blob/main/config/settings_data.json)

Plaćanje:
- [NBS: instant plaćanja na sajtovima trgovaca](https://n1info.rs/biznis/a611285-NBS-Od-danas-instant-placanja-na-sajtovima-trgovaca/)
- [NBS: rast internet plaćanja (2026)](https://www.021.rs/info/biznis-i-ekonomija/446672/nbs-internet-placanja-u-srbiji-nastavljaju-snazan-rast)
- [Halkbank: uslovi za prihvatanje kartica](https://www.halkbank.rs/upload/documents/opsti-uslovi/2025/06/Optti_uslovi_poslovanja_za_prihvatanje_platnih_kartica_na_prodajnim_mestima___u_primeni_od_1.7.2025._godine.pdf)
- [UniCredit: uslovi za e-commerce](https://unicreditbank.rs/content/dam/cee2020-pws-rs/oup/2025/srpski/pravna-lica/Posebni%20uslovi%20poslovanja%20o%20pruzanju%20Ecommerce%20usluga%20za%20pravna%20lica%20u%20primeni%20od%2006.05.2025.pdf)

Fontovi (podaci Google Fonts-a i uzor):
- [Titillium Web](https://raw.githubusercontent.com/google/fonts/main/ofl/titilliumweb/METADATA.pb)
- [IBM Plex Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsans/METADATA.pb)
- [mts.rs: stylesheet sa fontom Titillium Web](https://mts.rs/assets/ecommerce/dist/css/mts-b2c-styles.css)

AI, rezolucija i provera fajla:
- [Cene AI slika 2026](https://costlayer.ai/blog/image-generation-api-pricing-2026-complete-cost-comparison)
- [Nano Banana: cene](https://www.myarchitectai.com/blog/nano-banana-api-pricing)
- [API-ji za uvećanje slike](https://letsenhance.io/blog/all/best-upscaler-api/amp/)
- [Rezolucija za veliki format (instantprint)](https://www.instantprint.co.uk/printspiration/print-design-tips/resolution-guide-for-large-format-products)
- [Rezolucija prema udaljenosti (Kwik Kopy)](https://kwikkopy.com.au/?p=9081)
- [lint-pdf (otvorena PDF provera)](https://lintpdf.pages.dev/)
- [Enfocus PitStop (komercijalno)](https://www.enfocus.com/en/pitstop-pro)

Dizajn:
- [Znaci AI dizajna](https://www.925studios.co/blog/ai-slop-design-tells)
- [Zašto AI pravi iste sajtove](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- [relevovinco.com](https://relevovinco.com/): uzor za pravilo „pravi materijal“ (izgled sajta kao materijal koji prodaju)

Pravo:
- [Zakon o elektronskoj trgovini](https://must.gov.rs/extfile/sr/2208/zakon_o_elektronskoj_trgovini.pdf)
