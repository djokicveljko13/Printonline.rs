"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MaterialSample from "@/components/MaterialSample";

// Oblik jednog proizvoda koji stiže iz API-ja. Mora da se poklapa sa ProizvodListaDto
// u backendu (ista imena polja, samo sa malim početnim slovom).
type Proizvod = {
  slug: string;
  naziv: string;
  kratakOpis: string;
  nacinObracuna: "PoKomadu" | "PoKvadratu";
  cenaOd: number | null;
  zaKolicinu: number | null;
};

// U razvoju API radi na drugoj adresi (localhost:5010). Na serveru će Nginx
// služiti sajt i API na istoj adresi, pa je adresa prazna i poziv ide na /api/proizvodi.
const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:5010" : "";

// PRIVREMENO: sve cene u bazi su izmišljene (backend/baza/probni-podaci.sql).
// Pre puštanja sajta obrisati ovu konstantu i oznaku "probna cena" na kartici.
const PRIKAZI_PROBNU_CENU = true;

// Za šta važi cena, sitnije pored nje: "po m²" ili "za 100 kom".
function opisJedinice(proizvod: Proizvod): string {
  if (proizvod.nacinObracuna === "PoKvadratu") {
    return "po m²";
  }

  if (proizvod.zaKolicinu !== null) {
    return `za ${proizvod.zaKolicinu.toLocaleString("sr-RS")} kom`;
  }

  return "";
}

// Pretraga ne sme da zavisi od kvačica: "stampa" mora da nađe "štampa".
function bezDijakritika(tekst: string): string {
  return tekst
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

type ProductGridProps = {
  pretraga?: string;
  // Opciono ograničenje (npr. prvih 8 na početnoj); bez njega prikazujemo sve.
  limit?: number;
};

export default function ProductGrid({ pretraga = "", limit }: ProductGridProps) {
  const [proizvodi, setProizvodi] = useState<Proizvod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(`${API_URL}/api/proizvodi`);
        if (!response.ok) {
          setError(true);
          return;
        }

        const data: Proizvod[] = await response.json();
        setProizvodi(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Mreža kartica: 1 kolona na uskom telefonu, 2 na širem/tabletu, 4 na desktopu.
  const mreza = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4";

  // 1. Čekamo odgovor: skeleton kartice iste veličine kao prave.
  if (loading) {
    const brojKartica = limit ?? 8;
    return (
      <div className={mreza}>
        {Array.from({ length: brojKartica }).map((_, indeks) => (
          <div
            key={indeks}
            className="animate-pulse overflow-hidden rounded-xl border border-line bg-paper"
          >
            <div className="aspect-square bg-tray" />
            <div className="p-4 sm:p-5">
              <div className="h-6 w-2/3 rounded-sm bg-line" />
              <div className="mt-2.5 h-4 w-full rounded-sm bg-line" />
              <div className="mt-1.5 h-4 w-4/5 rounded-sm bg-line" />
              <div className="mt-5 h-5 w-1/2 rounded-sm bg-line" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 2. Nešto nije u redu sa API-jem.
  if (error) {
    return (
      <p className="text-ink-muted">
        Proizvodi trenutno nisu dostupni. Osvežite stranicu ili pokušajte malo kasnije.
      </p>
    );
  }

  // 3. API je odgovorio, ali nema nijednog proizvoda.
  if (proizvodi.length === 0) {
    return <p className="text-ink-muted">Trenutno nema proizvoda.</p>;
  }

  const reci = bezDijakritika(pretraga)
    .split(" ")
    .filter((rec) => rec !== "");

  const filtrirani = proizvodi.filter((proizvod) => {
    const tekst = bezDijakritika(proizvod.naziv + " " + proizvod.kratakOpis);
    return reci.every((rec) => tekst.includes(rec));
  });

  // 4. Pretraga ne nalazi ništa.
  if (filtrirani.length === 0) {
    return (
      <div>
        <p className="text-ink-muted">Nema proizvoda za „{pretraga}“.</p>
        <Link
          href="/proizvodi"
          className="mt-4 inline-block font-semibold text-brand hover:text-brand-hover hover:underline"
        >
          Prikaži sve proizvode
        </Link>
      </div>
    );
  }

  const prikazani = limit ? filtrirani.slice(0, limit) : filtrirani;
  const imaJos = limit !== undefined && filtrirani.length > limit;

  // 5. Prave kartice proizvoda iz baze.
  return (
    <div>
      <div className={mreza}>
        {prikazani.map((proizvod) => (
          <Link
            key={proizvod.slug}
            href={`/proizvodi/${proizvod.slug}`}
            className="sample-card group flex flex-col overflow-hidden rounded-xl border border-line bg-paper transition-shadow hover:shadow-md focus-visible:outline-offset-4"
          >
            <MaterialSample slug={proizvod.slug} />

            <div className="flex flex-1 flex-col gap-1.5 p-4 sm:p-5">
              <h3 className="font-heading text-xl leading-[26px] font-semibold text-ink">
                {proizvod.naziv}
              </h3>
              <p className="text-[15px] leading-[22px] text-ink-muted">{proizvod.kratakOpis}</p>

              <div className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-3.5">
                {proizvod.cenaOd !== null ? (
                  <span>
                    <span className="text-sm text-ink-muted">od </span>
                    <strong className="font-heading text-[22px] leading-[26px] font-bold text-ink">
                      {proizvod.cenaOd.toLocaleString("sr-RS", { maximumFractionDigits: 2 })} RSD
                    </strong>
                    <span className="text-sm text-ink-muted"> {opisJedinice(proizvod)}</span>
                  </span>
                ) : (
                  <strong className="font-heading text-lg font-bold text-ink-muted">
                    Cena uskoro
                  </strong>
                )}

                <span className="rounded-lg bg-brand-soft px-3 py-1 text-sm font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  Izaberi
                </span>
              </div>

              {PRIKAZI_PROBNU_CENU && proizvod.cenaOd !== null && (
                <span className="text-xs leading-4 text-ink-muted">probna cena</span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {imaJos && (
        <div className="mt-8 text-center">
          <Link
            href="/proizvodi"
            className="inline-flex items-center justify-center rounded-xl bg-surface px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-tray"
          >
            Pogledaj sve proizvode ({filtrirani.length})
          </Link>
        </div>
      )}
    </div>
  );
}
