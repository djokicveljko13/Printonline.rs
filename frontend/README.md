# PrintOnline: frontend

Next.js (App Router), React, TypeScript i Tailwind CSS. Sajt je statički export (`output: "export"` u `next.config.ts`), a podaci o proizvodima dolaze iz API-ja koji se pravi u [../backend](../backend) (adresa u razvoju: `http://localhost:5010`).

## Pokretanje

U ovom folderu (`frontend`):

```bash
npm install     # samo prvi put
npm run dev     # razvoj, otvori http://localhost:3000
npm run lint    # provera koda
npm run build   # gotov sajt u folderu out/
```

## Struktura

- `app/`: stranice. `layout.tsx` je okvir svake stranice (fontovi, uvod, header, futer), `page.tsx` je početna, a `globals.css` ima boje, fontove i sav CSS pokret.
- `components/`: `SiteHeader`, `SiteFooter`, `SiteIntro` (uvod sa znakom P) i `OrderAnimation` (špil tabaka na početnoj).
- `public/`: logo i slike. Ono što je tu dostupno je sa korena sajta (`/printonline-logo-belo.svg`).

Pravila izgleda i objašnjenje čemu služi koji fajl su u [../docs/dizajn.md](../docs/dizajn.md), a plan i redosled rada u [../docs/plan-funkcionalnosti.md](../docs/plan-funkcionalnosti.md).
