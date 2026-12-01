"use client";

import { useEffect, useState } from "react";

// Samo polja za cenu iz ProizvodDetaljiDto u backendu.
type CenovniRazred = {
  kolicina: number;
  cena: number;
};

type CenaProizvoda = {
  nacinObracuna: "PoKomadu" | "PoKvadratu";
  cenaPoKvadratu: number | null;
  cenovniRazredi: CenovniRazred[];
};

// Ista adresa kao u ProductGrid: u razvoju localhost:5010, na serveru ista adresa kao sajt.
const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:5010" : "";

// PRIVREMENO: cene u bazi su izmišljene. Obrisati pre puštanja, kao i u ProductGrid.
const PRIKAZI_PROBNU_CENU = true;

// 1800 → "1.800", 950.5 → "950,5"
function formatirajIznos(iznos: number): string {
  return iznos.toLocaleString("sr-RS", { maximumFractionDigits: 2 });
}

type ProductPriceProps = {
  slug: string;
};

export default function ProductPrice({ slug }: ProductPriceProps) {
  const [cena, setCena] = useState<CenaProizvoda | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Stranica postoji od build-a, ali je proizvod posle toga isključen u bazi.
  const [notAvailable, setNotAvailable] = useState(false);

  // [slug]: efekat koristi slug, pa React mora da zna da zavisi od njega.
  useEffect(() => {
    async function loadPrice() {
      try {
        const response = await fetch(`${API_URL}/api/proizvodi/${slug}`);

        if (response.status === 404) {
          setNotAvailable(true);
          return;
        }

        if (!response.ok) {
          setError(true);
          return;
        }

        const data: CenaProizvoda = await response.json();
        setCena(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadPrice();
  }, [slug]);

  // 1. Čekamo odgovor: sivi pravougaonici umesto cene.
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 w-40 bg-line" />
        <div className="mt-3 h-4 w-56 bg-line" />
      </div>
    );
  }

  // 2. Proizvod više nije u ponudi.
  if (notAvailable) {
    return <p className="text-ink-muted">Ovaj proizvod trenutno nije u ponudi.</p>;
  }

  // 3. API ne radi. "cena === null" je tu i zbog TypeScript-a:
  //    posle ove provere on zna da cena sigurno postoji.
  if (error || cena === null) {
    return (
      <p className="text-ink-muted">
        Cena trenutno nije dostupna. Osvežite stranicu ili pokušajte malo kasnije.
      </p>
    );
  }

  // 4. Po m²: jedna cena po kvadratu.
  if (cena.nacinObracuna === "PoKvadratu") {
    if (cena.cenaPoKvadratu === null) {
      return <p className="text-ink-muted">Cena uskoro</p>;
    }

    return (
      <div>
        <p className="font-heading text-2xl font-bold">
          {formatirajIznos(cena.cenaPoKvadratu)} RSD/m²
        </p>
        <p className="mt-1 text-sm text-ink-muted">Ukupna cena zavisi od dimenzija.</p>
        {PRIKAZI_PROBNU_CENU && <p className="text-sm text-ink-muted">probna cena</p>}
      </div>
    );
  }

  // 5. Po komadu: tabela tiraža.
  if (cena.cenovniRazredi.length === 0) {
    return <p className="text-ink-muted">Cena uskoro</p>;
  }

  return (
    <div>
      <table className="w-full max-w-sm">
        <thead>
          <tr className="text-left text-sm text-ink-muted">
            <th className="pb-2 font-normal">Količina</th>
            <th className="pb-2 text-right font-normal">Cena</th>
          </tr>
        </thead>
        <tbody>
          {cena.cenovniRazredi.map((razred) => (
            <tr key={razred.kolicina} className="border-t border-line">
              <td className="py-2">{razred.kolicina.toLocaleString("sr-RS")} kom</td>
              <td className="py-2 text-right font-semibold">{formatirajIznos(razred.cena)} RSD</td>
            </tr>
          ))}
        </tbody>
      </table>
      {PRIKAZI_PROBNU_CENU && <p className="mt-2 text-sm text-ink-muted">probna cena</p>}
    </div>
  );
}
