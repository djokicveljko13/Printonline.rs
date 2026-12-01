"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  // menuOpen pamti da li je meni za telefon otvoren. Na početku je zatvoren.
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    // Tamna traka, ista kao prvi ekran početne (klasa ink-surface je u globals.css).
    <header className="ink-surface border-b border-white/10">
      {/* flex-wrap: na telefonu pretraga ode u drugi red, preko cele širine. */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link href="/" className="mr-auto flex flex-col lg:mr-0">
          <Image
            src="/printonline-wordmark-white.svg"
            alt="PrintOnline"
            width={164}
            height={25}
            loading="eager"
          />
          <span className="self-end text-xs leading-3 text-white/60">by Grafo dizajn</span>
        </Link>

        {/* Pretraga je obična forma: Enter ili "Traži" otvara /proizvodi?pretraga=upisana-reč.
            order-last: na telefonu ide poslednja, u novi red; na širokom ekranu stoji u sredini. */}
        <form
          action="/proizvodi"
          className="order-last flex w-full lg:order-none lg:mx-auto lg:w-auto lg:max-w-md lg:flex-1"
        >
          {/* Naziv polja za čitače ekrana; sr-only ga krije sa ekrana, a čitač ga i dalje pročita. */}
          <label htmlFor="site-search" className="sr-only">
            Pretražite proizvode
          </label>
          <div className="relative flex-1">
            {/* Lupa u polju, samo kao ukras. */}
            <svg
              viewBox="0 0 20 20"
              className="pointer-events-none absolute top-1/2 left-3 h-4.5 w-4.5 -translate-y-1/2 text-ink-muted"
            >
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M13 13 L17.5 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="site-search"
              type="search"
              name="pretraga"
              placeholder="Pretražite proizvode, npr. folija"
              className="h-11 w-full rounded-l-sm bg-paper pr-3 pl-10 text-base text-ink placeholder:text-ink-muted"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-r-sm bg-brand px-4 font-semibold text-white hover:bg-brand/85"
          >
            Traži
          </button>
        </form>

        <div className="flex items-center gap-6">
          {/* Na širokom ekranu se linkovi vide u headeru; na telefonu ih otvara dugme "Meni". */}
          <nav className="hidden items-center gap-6 lg:flex">
            <Link href="/#proizvodi" className="font-semibold hover:text-brand-light">
              Proizvodi
            </Link>
            <Link href="/kako-poruciti" className="font-semibold hover:text-brand-light">
              Kako poručiti
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="font-semibold hover:text-brand-light lg:hidden"
          >
            {menuOpen ? "Zatvori" : "Meni"}
          </button>
          <Link href="/korpa" className="font-semibold hover:text-brand-light">
            Korpa
          </Link>
        </div>
      </div>

      {/* Meni za telefon: pravi se u kodu samo kad je menuOpen true, a lg:hidden ga krije na širokom ekranu. */}
      {menuOpen && (
        <nav className="border-t border-white/10 lg:hidden">
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-4 py-2">
            <li>
              <Link
                href="/#proizvodi"
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-semibold hover:text-brand-light"
              >
                Proizvodi
              </Link>
            </li>
            <li>
              <Link
                href="/kako-poruciti"
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-semibold hover:text-brand-light"
              >
                Kako poručiti
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
