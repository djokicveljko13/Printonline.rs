"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MaterialSample from "@/components/MaterialSample";

// Oblik jednog proizvoda koji stiže iz API-ja. Mora da se poklapa sa ProizvodListaDto
// u backendu (ista imena polja, samo sa malim početnim slovom).
// "string | null" znači da vrednost može da bude i prazna (null).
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

// Pravi tekst cene za karticu, npr. "od 1.800 RSD".
function formatirajCenu(proizvod: Proizvod): string {
  // Proizvod bez cene (npr. nema nijedan cenovni razred).
  if (proizvod.cenaOd === null) {
    return "Cena uskoro";
  }

  // "sr-RS" piše broj po našim pravilima: 1.800 (tačka za hiljade), 950,5 (zarez za decimale).
  const cena = proizvod.cenaOd.toLocaleString("sr-RS", { maximumFractionDigits: 2 });
  return `od ${cena} RSD`;
}

// Za šta važi cena, sitnije pored nje: "po m²" ili "za 100 kom".
function opisJedinice(proizvod: Proizvod): string {
  if (proizvod.nacinObracuna === "PoKvadratu") {
    return "po m²";
  }

  // Kod proizvoda po komadu API šalje i tiraž za koji važi najniža cena.
  if (proizvod.zaKolicinu !== null) {
    return `za ${proizvod.zaKolicinu.toLocaleString("sr-RS")} kom`;
  }

  return "";
}

// Pretraga ne sme da zavisi od kvačica: "stampa" mora da nađe "štampa".
// Mala slova, a š, č, ć, ž (i đ kao "dj") postaju slova bez kvačice.
function bezDijakritika(tekst: string): string {
  return tekst
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD") // razdvoji slovo od kvačice: š postaje s + kvačica
    .replace(/[̀-ͯ]/g, ""); // obriši sve kvačice
}

// pretraga je tekst iz adrese (?pretraga=folija). Može da ne postoji, tada prikazujemo sve.
type ProductGridProps = {
  pretraga?: string;
};

export default function ProductGrid({ pretraga = "" }: ProductGridProps) {
  // Lista proizvoda: na početku prazna, popuni je odgovor API-ja.
  const [proizvodi, setProizvodi] = useState<Proizvod[]>([]);
  // loading je true dok čekamo odgovor; tada prikazujemo skeleton.
  const [loading, setLoading] = useState(true);
  // error postaje true ako API ne odgovori ili vrati grešku.
  const [error, setError] = useState(false);

  // Prazna lista [] na kraju znači: pokreni samo jednom, kad se komponenta prvi put prikaže.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(`${API_URL}/api/proizvodi`);

        // fetch ne baca grešku za 404 ili 500, pa status proveravamo sami.
        if (!response.ok) {
          setError(true);
          return;
        }

        const data: Proizvod[] = await response.json();
        setProizvodi(data);
      } catch {
        // Ovde dolazimo kad nema veze sa API-jem (npr. server ugašen).
        setError(true);
      } finally {
        // finally se izvršava u oba slučaja: čekanje je gotovo.
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Mreža kartica: 2 kolone na telefonu, 3 na velikom ekranu.
  // Ista je za skeleton i za prave kartice, da se stranica ne pomera kad podaci stignu.
  const mreza = "grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16";

  // 1. Čekamo odgovor: 6 sivih kartica koje pulsiraju (skeleton).
  //    Iste su veličine kao prave kartice: kvadrat za uzorak, pa redovi teksta.
  if (loading) {
    return (
      <div className={mreza}>
        {[1, 2, 3, 4, 5, 6].map((broj) => (
          <div key={broj} className="animate-pulse">
            <div className="aspect-square rounded bg-line" />
            <div className="mt-4 h-6 w-2/3 bg-line" />
            <div className="mt-3 h-4 w-full bg-line" />
            <div className="mt-2 h-4 w-4/5 bg-line" />
            <div className="mt-4 h-5 w-1/3 bg-line" />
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

  // Pretragu delimo na reči. Proizvod prolazi ako se SVAKA reč nalazi
  // u njegovom nazivu ili kratkom opisu. Bez reči (prazna pretraga) prolaze svi,
  // jer every nad praznom listom uvek vraća true.
  const reci = bezDijakritika(pretraga)
    .split(" ")
    .filter((rec) => rec !== "");

  // filter zadržava samo proizvode koji prolaze uslov (kao LINQ Where).
  const prikazani = proizvodi.filter((proizvod) => {
    const tekst = bezDijakritika(proizvod.naziv + " " + proizvod.kratakOpis);
    return reci.every((rec) => tekst.includes(rec));
  });

  // 4. Pretraga ne nalazi ništa.
  if (prikazani.length === 0) {
    return (
      <div>
        <p className="text-ink-muted">Nema proizvoda za „{pretraga}“.</p>
        <Link href="/proizvodi" className="mt-4 inline-block font-semibold text-brand hover:underline">
          Prikaži sve proizvode
        </Link>
      </div>
    );
  }

  // 5. Prave kartice. map pravi jednu karticu za svaki proizvod (kao LINQ Select).
  //    key mora da bude jedinstven, a slug je jedinstven u bazi.
  return (
    <div className={mreza}>
      {prikazani.map((proizvod) => (
        // Hover: uzorak materijala pokaže svoju osobinu. Pokret je u samples.css,
        // a okida ga klasa sample-card na kartici.
        <Link
          key={proizvod.slug}
          href={`/proizvodi/${proizvod.slug}`}
          className="sample-card block focus-visible:outline-offset-[6px]"
        >
          <MaterialSample slug={proizvod.slug} />
          <h3 className="mt-4 font-heading text-lg leading-[22px] font-bold md:text-[22px] md:leading-[26px]">
            {proizvod.naziv}
          </h3>
          <p className="mt-1.5 text-sm text-ink-muted md:text-base">{proizvod.kratakOpis}</p>

          {/* Cena krupno, pored nje sitnije za šta važi ("po m²", "za 100 kom"). */}
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <strong className="font-heading text-xl leading-6 font-bold md:text-2xl md:leading-7">
              {formatirajCenu(proizvod)}
            </strong>
            {proizvod.cenaOd !== null && (
              <span className="text-sm text-ink-muted">{opisJedinice(proizvod)}</span>
            )}
            {/* Privremena oznaka dok su cene izmišljene. */}
            {PRIKAZI_PROBNU_CENU && proizvod.cenaOd !== null && (
              <span className="rounded border border-black/12 px-1.5 py-px text-xs text-ink-muted">
                probna cena
              </span>
            )}
          </p>

          <span className="mt-2.5 inline-block font-semibold text-brand">
            Izaberi <span className="sample-arrow">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
