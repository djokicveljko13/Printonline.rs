# PrintOnline.rs — uputstva za Antigravity

Ovaj projekat deli pravila i memoriju sa Claude Code-om, kako bi Veljko mogao u svakom trenutku da nastavi rad u bilo kom od ta dva alata bez dupliranja izvora istine.

## 1. Projektna pravila (`CLAUDE.md`)

@[CLAUDE.md](./CLAUDE.md)

## 2. Claude Code memorija (Veljko, način saradnje i lokalno okruženje)

Na početku nove sesije obavezno pročitaj indeks memorije i relevantne fajlove iz Claude Code foldera pomoću `read_file`:

- Indeks: `C:/Users/Win11/.claude/projects/c--Users-Win11-Desktop-projekti-portfolio-printonline/memory/MEMORY.md`
- Folder sa pojedinačnim fajlovima: `C:/Users/Win11/.claude/projects/c--Users-Win11-Desktop-projekti-portfolio-printonline/memory/`

Pre svake izmene koda ili fajlova primeni pravila iz `CLAUDE.md` i te memorije (posebno: prvo plan pa čekaj potvrdu, bez commita bez izričitog zahteva, bez pokretanja dev servera u pozadini, bez ARIA atributa u našim komponentama, stanje projekta ide u `docs/plan-funkcionalnosti.md`, a ne ovde ni u `CLAUDE.md`).

## 3. Fokus učenja i stil interfejsa (dogovor 6. 12. 2026)

- **Frontend ne učimo kroz sintaksu** (HTML/CSS/Tailwind klase piše agent), nego kroz **5 inženjerskih mentalnih modela** koje kratko objašnjavamo na stvarnom kodu kad god se pojave: (1) granica Browser vs Server, (2) mentalni model `state` / `props` / `useEffect`, (3) stanja API poziva (`loading`, `error`, `empty`, `data`) + `debounce` i zastareli odgovori, (4) brzo čitanje strukture komponente u diffu, (5) provera preko browser DevTools (`Network` i `Console`).
-Posle svakog većeg koraka kratko istakni **šta je u diffu stvarno bitno za razumevanje sistema**, a šta je samo stil i raspored.
- **Tekst i dugmad na sajtu:** ne koristi m-dash (`—`) niti tekstualne strelice (`→`) na dugmadima i karticama.

## 4. Gde se upisuju izmene (jedan izvor istine)

- Odluke o proizvodu, dizajnu i stanju: u repozitorijumu (`docs/plan-funkcionalnosti.md`, `docs/dizajn.md`, `backend/baza/sema-baze.md`).
- Stalna pravila za rad na projektu: u `CLAUDE.md` (uz Veljkovo odobrenje).
- Veljkove lične preferencije i nijanse lokalnog okruženja: u postojeći Claude Code memory folder iznad (ne pravi paralelnu kopiju za Antigravity).
