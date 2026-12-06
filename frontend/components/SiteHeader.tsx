"use client";

import { useState } from "react";
import Link from "next/link";
import type { NavProizvod } from "@/app/layout";
import BrandLogo from "@/components/BrandLogo";

const mobileHelpLinks = [
  { href: "/pomoc-pri-izboru", label: "Pomoć pri izboru" },
  { href: "/kako-poruciti", label: "Kako poručiti" },
  { href: "/priprema-fajla", label: "Priprema fajla" },
  { href: "/cesta-pitanja", label: "Česta pitanja" },
  { href: "/kontakt", label: "Kontakt" },
];

// Najtraženije prečice: pojedinačni proizvodi vode direktno na /proizvodi/[slug],
// a porodice proizvoda (PVC folije, Flajeri) na filtriranu listu. Prikazuju se samo ako postoje u API-ju.
const featuredLinks = [
  { href: "/proizvodi?pretraga=pvc+folija", label: "PVC folije", slugPrefix: "pvc-folija" },
  { href: "/proizvodi/cerada", label: "Cerada", slug: "cerada" },
  { href: "/proizvodi?pretraga=flajeri", label: "Flajeri", slugPrefix: "flajeri-" },
  { href: "/proizvodi/plakat-a3", label: "Plakati", slug: "plakat-a3" },
  { href: "/proizvodi/roll-up-baner", label: "Roll up baneri", slug: "roll-up-baner" },
  { href: "/proizvodi/vizit-karte", label: "Vizit karte", slug: "vizit-karte" },
];

type SiteHeaderProps = {
  proizvodi: NavProizvod[];
};

export default function SiteHeader({ proizvodi }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const najtrazenije = featuredLinks.filter((item) => {
    if ("slug" in item) {
      return proizvodi.some((p) => p.slug === item.slug);
    }
    return proizvodi.some((p) => p.slug.startsWith(item.slugPrefix));
  });

  return (
    <header className="w-full border-b border-line bg-paper text-ink">
      {/* 1. Glavni red: logo, pretraga, uočljivo dugme Online dizajner i Korpa */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 pt-4 pb-3 sm:px-8 lg:pb-2">
        <Link href="/">
          <BrandLogo variant="light" />
        </Link>

        {/* Pretraga: pilula sa okruglim zelenim dugmetom lupe na desnoj strani */}
        <form
          action="/proizvodi"
          className="order-last flex h-12 w-full items-center rounded-full border border-field-border/60 bg-paper p-1 pl-5 shadow-xs transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 lg:order-none lg:max-w-lg lg:flex-1"
        >
          <label htmlFor="site-search" className="sr-only">
            Pretražite proizvode
          </label>
          <input
            id="site-search"
            type="search"
            name="pretraga"
            placeholder="Pretražite proizvode (folija, cerada, vizit karte...)"
            className="min-w-0 flex-1 border-0 bg-transparent pr-3 text-sm text-ink outline-none placeholder:text-ink-muted sm:text-base"
          />
          <button
            type="submit"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <span className="sr-only">Traži</span>
          </button>
        </form>

        {/* Desne akcije */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/dizajner"
            className="hidden h-11 items-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-ink/85 lg:flex"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-brand-light"
            >
              <path d="M4 20l4-1 11-11-3-3L5 16z" />
              <path d="M14 6l3 3" />
            </svg>
            Online dizajner
          </Link>

          <Link
            href="/korpa"
            className="flex h-11 items-center gap-2 rounded-xl bg-surface px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-tray"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 4h2l2.2 11h11.3L21 7H6.2" />
              <circle cx="9" cy="19.5" r="1.4" />
              <circle cx="17" cy="19.5" r="1.4" />
            </svg>
            <span className="hidden sm:inline">Korpa</span>
            <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-white">
              0
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="h-11 cursor-pointer rounded-xl border border-line bg-paper px-3.5 text-sm font-semibold text-ink hover:bg-surface lg:hidden"
          >
            {menuOpen ? "Zatvori" : "Meni"}
          </button>
        </div>
      </div>

      {/* 2. Donji red navigacije (desktop): jasno istaknute grupe bez duplih linija */}
      <nav className="mx-auto hidden w-full max-w-7xl items-center justify-between gap-4 px-8 pt-1.5 pb-3 text-sm lg:flex">
        <div className="flex items-center gap-2">
          <Link
            href="/proizvodi"
            className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="4" width="6" height="6" />
              <rect x="14" y="4" width="6" height="6" />
              <rect x="4" y="14" width="6" height="6" />
              <rect x="14" y="14" width="6" height="6" />
            </svg>
            Svi proizvodi
          </Link>

          {najtrazenije.length > 0 && (
            <div className="ml-2 flex items-center gap-1 rounded-xl bg-surface px-2 py-1">
              <span className="rounded-md bg-brand-soft px-2.5 py-1 text-xs font-bold tracking-wide text-brand uppercase">
                Najtraženije
              </span>
              {najtrazenije.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-paper hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/pomoc-pri-izboru"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface hover:text-ink"
          >
            Pomoć pri izboru
          </Link>
          <Link
            href="/kontakt"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface hover:text-ink"
          >
            Kontakt
          </Link>
          <Link
            href="/porudzbina/status"
            className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 8l-9-5-9 5 9 5 9-5z" />
              <path d="M3 8v8l9 5 9-5V8" />
              <path d="M12 13v8" />
            </svg>
            Status porudžbine
          </Link>
        </div>
      </nav>

      {/* Meni za telefon */}
      {menuOpen && (
        <nav className="border-t border-line bg-paper lg:hidden">
          <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-8">
            <div className="flex flex-wrap gap-2.5 border-b border-line pb-4">
              <Link
                href="/proizvodi"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Svi proizvodi
              </Link>
              <Link
                href="/dizajner"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/85"
              >
                Online dizajner
              </Link>
              <Link
                href="/porudzbina/status"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-tray"
              >
                Status porudžbine
              </Link>
            </div>

            {proizvodi.length > 0 && (
              <div className="border-b border-line py-4">
                <p className="mb-2 text-xs font-semibold text-ink-muted">Proizvodi</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {proizvodi.map((proizvod) => (
                    <li key={proizvod.slug}>
                      <Link
                        href={`/proizvodi/${proizvod.slug}`}
                        onClick={() => setMenuOpen(false)}
                        className="block py-1 font-medium text-ink hover:text-brand"
                      >
                        {proizvod.naziv}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pt-4 text-sm">
              {mobileHelpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-1 text-ink-muted hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
