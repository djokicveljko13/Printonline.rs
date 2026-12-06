"use client";

import { useState } from "react";

const koraci = [
  {
    naslov: "Izaberite proizvod i dimenzije",
    opis: "Odaberite željene dimenzije ili količinu i odmah saznajte cenu.",
  },
  {
    naslov: "Priložite ili kreirajte dizajn",
    opis: "Dodajte svoj dizajn ili kreirajte novi. Pre štampe proveravamo vaš fajl kako bismo osigurali kvalitet otiska.",
  },
  {
    naslov: "Štampa i dostava",
    opis: "Mi se brinemo o štampi, a vi birate dostavu na željenu adresu ili lično preuzimanje u Jagodini.",
  },
];

function StepIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 8l-9-5-9 5 9 5 9-5z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </svg>
  );
}

export default function OrderProcessShowcase() {
  const [aktivanKorak, setAktivanKorak] = useState(0);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 lg:py-20">
      <div className="rounded-2xl bg-surface p-6 sm:p-10 lg:p-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm italic font-medium text-brand">Jednostavno online poručivanje</p>
          <h2 className="font-heading text-[32px] leading-[1.1] font-bold tracking-tight text-ink md:text-[42px]">
            Profesionalna štampa nikada nije bila jednostavnija.
          </h2>
          <p className="text-base leading-7 text-ink-soft sm:text-[17px]">
            Od ideje do gotovog proizvoda u samo nekoliko klikova. Bez čekanja na ponudu i
            nepotrebnih poziva, uz transparentne cene i brzu isporuku.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Levo: tri klikabilna koraka */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {koraci.map((korak, indeks) => {
              const aktivan = aktivanKorak === indeks;
              return (
                <button
                  key={korak.naslov}
                  type="button"
                  onClick={() => setAktivanKorak(indeks)}
                  className={`flex cursor-pointer items-start gap-4 rounded-xl p-5 text-left transition-all ${aktivan
                      ? "bg-paper shadow-md ring-2 ring-brand"
                      : "border border-line bg-paper/65 hover:bg-paper"
                    }`}
                >
                  <div
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${aktivan
                        ? "bg-brand text-white"
                        : "border border-line bg-paper text-ink"
                      }`}
                  >
                    <StepIcon index={indeks} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg leading-6 font-bold text-ink">
                      {korak.naslov}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-ink-muted">{korak.opis}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desno: živ vizuelni prikaz izabranog koraka */}
          <div className="ink-surface flex flex-col justify-center rounded-xl p-6 text-white sm:p-8 lg:col-span-6">
            {aktivanKorak === 0 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-brand-light uppercase">
                    Obračun cene uživo
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-on-dark-muted">
                    PVC folija, sjaj
                  </span>
                </div>

                <div className="space-y-4 rounded-xl bg-paper p-5 text-ink shadow-lg">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-surface p-3">
                      <span className="block text-xs text-ink-muted">Širina</span>
                      <strong className="font-heading text-lg font-bold">200 cm</strong>
                    </div>
                    <div className="rounded-lg bg-surface p-3">
                      <span className="block text-xs text-ink-muted">Visina</span>
                      <strong className="font-heading text-lg font-bold">100 cm</strong>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-3">
                    <span className="text-sm text-ink-muted">Površina 2,00 m²</span>
                    <strong className="font-heading text-2xl font-bold text-brand">
                      2.600 RSD
                    </strong>
                  </div>
                </div>


              </div>
            )}

            {aktivanKorak === 1 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-brand-light uppercase">
                    Dvostruka kontrola fajla
                  </span>
                  <span className="rounded-md bg-brand/35 px-2.5 py-1 text-xs font-semibold text-brand-light">
                    Provereno
                  </span>
                </div>

                <div className="space-y-3 rounded-xl bg-paper p-5 text-ink shadow-lg">
                  <div className="flex items-center justify-between border-b border-line pb-2.5">
                    <span className="text-sm font-semibold">izlog-prodavnice.pdf</span>
                    <span className="text-xs text-ink-muted">14,2 MB</span>
                  </div>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2.5 font-medium text-brand">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold">
                        ✓
                      </span>
                      Rezolucija je oštra za 200 × 100 cm
                    </div>
                    <div className="flex items-center gap-2.5 font-medium text-brand">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold">
                        ✓
                      </span>
                      Odnos stranica odgovara izabranoj meri
                    </div>
                    <div className="flex items-center gap-2.5 font-medium text-ink">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface text-xs font-bold">
                        2
                      </span>
                      Pre štampe fajl potvrđuje i zaposleni u štampariji
                    </div>
                  </div>
                </div>

                <p className="text-sm text-on-dark-muted">
                  Ako nešto treba da se prilagodi, javljamo mejlom pre nego što fajl uđe u štampu.
                </p>
              </div>
            )}

            {aktivanKorak === 2 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-brand-light uppercase">
                    Praćenje porudžbine
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-on-dark-muted">
                    Porudžbina #2026-0142
                  </span>
                </div>

                <div className="space-y-3 rounded-xl bg-paper p-5 text-sm text-ink shadow-lg">
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                    <span className="font-semibold">Fajl pregledan i pušten u štampu</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                    <span className="font-semibold">
                      Predato kurirskoj službi ili spremno za preuzimanje
                    </span>
                  </div>
                  <div className="mt-2 rounded-lg bg-surface p-3 text-xs leading-5 text-ink-muted">
                    Plaćanje pouzećem, po predračunu za firme ili lično preuzimanje u Jagodini
                    (Narodnog fronta 40).
                  </div>
                </div>

                <p className="text-sm text-on-dark-muted">
                  Preko linka iz mejla u svakom trenutku vidite trenutni status porudžbine.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
