"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ProizvodPoKvadratu = {
  slug: string;
  naziv: string;
  nacinObracuna: "PoKomadu" | "PoKvadratu";
  cenaOd: number | null;
};

type OdgovorCene = {
  cena?: number;
  greska?: string;
};

const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:5010" : "";

// PRIVREMENO: cene u bazi su izmišljene. Obrisati pre puštanja, kao i u ProductGrid i PriceCalculator.
const PRIKAZI_PROBNU_CENU = true;

// Brze mere na klik, da kupac može jednim dodirom da proveri uobičajene dimenzije.
const POPULARNE_MERE = [
  { sirina: "100", visina: "50", label: "100 × 50" },
  { sirina: "150", visina: "100", label: "150 × 100" },
  { sirina: "200", visina: "100", label: "200 × 100" },
  { sirina: "300", visina: "150", label: "300 × 150" },
];

function formatirajIznos(iznos: number): string {
  return iznos.toLocaleString("sr-RS", { maximumFractionDigits: 2 });
}

export default function HeroCalculator() {
  const [proizvodi, setProizvodi] = useState<ProizvodPoKvadratu[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [izabraniSlug, setIzabraniSlug] = useState("pvc-folija-sjaj");
  const [sirinaCm, setSirinaCm] = useState("200");
  const [visinaCm, setVisinaCm] = useState("100");

  // Cenu uvek računa .NET server, nikad browser.
  const [ukupnaCena, setUkupnaCena] = useState<number | null>(null);
  const [greskaCene, setGreskaCene] = useState<string | null>(null);
  const [racunaSe, setRacunaSe] = useState(false);

  // 1. Učitava aktivne proizvode po m² iz API-ja. Podrazumevano bira PVC foliju, sjaj.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(`${API_URL}/api/proizvodi`);
        if (!response.ok) {
          setError(true);
          return;
        }

        const data: ProizvodPoKvadratu[] = await response.json();
        const poKvadratu = data.filter(
          (p) => p.nacinObracuna === "PoKvadratu" && p.cenaOd !== null
        );
        setProizvodi(poKvadratu);

        if (poKvadratu.length > 0) {
          const pvcSjaj = poKvadratu.find((p) => p.slug === "pvc-folija-sjaj");
          setIzabraniSlug(pvcSjaj ? pvcSjaj.slug : poKvadratu[0].slug);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // 2. Traži tačnu cenu od servera kad god se promeni proizvod ili mere (debounce 400 ms).
  useEffect(() => {
    if (proizvodi.length === 0 || !izabraniSlug) {
      return;
    }

    const meraJePrazna = sirinaCm === "" || visinaCm === "";
    let zastareo = false;

    async function izracunajCenu() {
      if (meraJePrazna) {
        setUkupnaCena(null);
        setGreskaCene(null);
        setRacunaSe(false);
        return;
      }

      setRacunaSe(true);
      const adresa = `${API_URL}/api/proizvodi/${izabraniSlug}/cena?sirinaCm=${sirinaCm}&visinaCm=${visinaCm}`;

      try {
        const response = await fetch(adresa);
        if (response.ok) {
          const data: OdgovorCene = await response.json();
          if (zastareo) return;
          setUkupnaCena(data.cena ?? null);
          setGreskaCene(null);
          return;
        }

        if (response.status === 400) {
          const data: OdgovorCene = await response.json();
          if (zastareo) return;
          setUkupnaCena(null);
          setGreskaCene(data.greska ?? "Proverite unete mere.");
          return;
        }

        if (zastareo) return;
        setUkupnaCena(null);
        setGreskaCene("Cena trenutno nije dostupna.");
      } catch {
        if (zastareo) return;
        setUkupnaCena(null);
        setGreskaCene("Cena trenutno nije dostupna.");
      } finally {
        if (!zastareo) {
          setRacunaSe(false);
        }
      }
    }

    const kasnjenje = meraJePrazna ? 0 : 400;
    const tajmer = setTimeout(izracunajCenu, kasnjenje);

    return () => {
      clearTimeout(tajmer);
      zastareo = true;
    };
  }, [proizvodi.length, izabraniSlug, sirinaCm, visinaCm]);

  const izabraniProizvod = proizvodi.find((p) => p.slug === izabraniSlug) ?? null;

  // Informativni prikaz površine pored cene sa servera.
  const sirinaBroj = Number(sirinaCm);
  const visinaBroj = Number(visinaCm);
  let opisPovrsine = "Upišite širinu i visinu u centimetrima.";
  if (
    izabraniProizvod?.cenaOd != null &&
    Number.isInteger(sirinaBroj) &&
    Number.isInteger(visinaBroj) &&
    sirinaBroj > 0 &&
    visinaBroj > 0
  ) {
    const povrsina = (sirinaBroj * visinaBroj) / 10000;
    const povrsinaTekst = povrsina.toLocaleString("sr-RS", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    opisPovrsine = `${povrsinaTekst} m² × ${formatirajIznos(izabraniProizvod.cenaOd)} RSD/m²`;
    if (povrsina < 1) {
      opisPovrsine += " (računa se najmanje 1 m²)";
    }
  }

  return (
    <div className="w-full max-w-[440px] rounded-xl bg-paper p-6 text-ink shadow-xl sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-2xl leading-[30px] font-bold text-ink">Proveri cenu?</h2>
        {izabraniProizvod?.cenaOd != null && (
          <span className="rounded-sm bg-surface px-2.5 py-1 text-xs font-semibold text-ink-muted">
            {formatirajIznos(izabraniProizvod.cenaOd)} RSD/m²
          </span>
        )}
      </div>

      {loading && (
        <div className="mt-5 space-y-4 animate-pulse">
          <div className="h-12 w-full rounded-lg bg-surface" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-12 rounded-lg bg-surface" />
            <div className="h-12 rounded-lg bg-surface" />
          </div>
          <div className="h-24 w-full rounded-lg bg-surface" />
          <div className="h-12 w-full rounded-lg bg-surface" />
        </div>
      )}

      {!loading && (error || proizvodi.length === 0) && (
        <div className="mt-5 space-y-4">
          <p className="text-sm text-ink-muted">
            Kalkulator trenutno nije dostupan. Izaberite proizvod direktno iz kataloga.
          </p>
          <Link
            href="/proizvodi"
            className="block rounded-xl bg-brand px-5 py-3.5 text-center text-base font-semibold text-white hover:bg-brand-hover"
          >
            Pogledaj sve proizvode
          </Link>
        </div>
      )}

      {!loading && !error && proizvodi.length > 0 && (
        <div className="mt-5 flex flex-col gap-4">
          {/* Izbor materijala (shadcn Select) */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="hero-proizvod" className="text-sm font-medium text-ink-muted">
              Proizvod
            </label>
            <Select value={izabraniSlug} onValueChange={setIzabraniSlug}>
              <SelectTrigger id="hero-proizvod">
                <SelectValue placeholder="Izaberite proizvod" />
              </SelectTrigger>
              <SelectContent>
                {proizvodi.map((proizvod) => (
                  <SelectItem key={proizvod.slug} value={proizvod.slug}>
                    {proizvod.naziv}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Unos širine i visine (shadcn Input) */}
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-ink-muted">Širina</span>
              <div className="relative">
                <Input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={sirinaCm}
                  onChange={(e) => setSirinaCm(e.target.value)}
                  className="pr-10 tabular-nums"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-ink-muted">
                  cm
                </span>
              </div>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-ink-muted">Visina</span>
              <div className="relative">
                <Input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={visinaCm}
                  onChange={(e) => setVisinaCm(e.target.value)}
                  className="pr-10 tabular-nums"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-ink-muted">
                  cm
                </span>
              </div>
            </label>
          </div>

          {/* Brzi izbor popularnih mera na klik */}
          <div className="flex flex-wrap gap-1.5">
            {POPULARNE_MERE.map((mera) => {
              const aktivna = sirinaCm === mera.sirina && visinaCm === mera.visina;
              return (
                <button
                  key={mera.label}
                  type="button"
                  onClick={() => {
                    setSirinaCm(mera.sirina);
                    setVisinaCm(mera.visina);
                  }}
                  className={`cursor-pointer rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors ${aktivna
                      ? "border-brand bg-brand-soft text-brand"
                      : "border-line bg-paper text-ink-muted hover:border-field-border hover:text-ink"
                    }`}
                >
                  {mera.label} cm
                </button>
              );
            })}
          </div>

          {/* Ukupna cena sa servera */}
          <div className="rounded-lg bg-surface p-4">
            <span className="block text-xs font-medium text-ink-muted">Ukupno</span>
            <p
              className={`mt-0.5 font-heading text-4xl leading-10 font-bold text-ink tabular-nums transition-opacity ${racunaSe ? "opacity-50" : ""
                }`}
            >
              {ukupnaCena !== null ? `${formatirajIznos(ukupnaCena)} RSD` : "0 RSD"}
            </p>
            {greskaCene !== null ? (
              <p className="mt-1.5 text-sm text-destructive">{greskaCene}</p>
            ) : (
              <p className="mt-1 text-sm text-ink-muted">{opisPovrsine}</p>
            )}
            <p className="mt-1 text-xs text-ink-muted">
              {PRIKAZI_PROBNU_CENU ? "probna cena · " : ""}
              bez PDV-a, dostava nije uključena
            </p>
          </div>

          <Link
            href={
              sirinaCm && visinaCm
                ? `/proizvodi/${izabraniSlug}?sirinaCm=${sirinaCm}&visinaCm=${visinaCm}`
                : `/proizvodi/${izabraniSlug}`
            }
            className="block rounded-xl bg-brand px-5 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Nastavi na proizvod
          </Link>
        </div>
      )}
    </div>
  );
}
