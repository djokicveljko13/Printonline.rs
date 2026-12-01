"use client";

import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

// Samo polja koja koristimo iz ProizvodDetaljiDto u backendu.
type CenovniRazred = {
  kolicina: number;
  cena: number;
};

type Dodatak = {
  id: number;
  naziv: string;
  procenatPovecanja: number;
};

type Proizvod = {
  slug: string;
  nacinObracuna: "PoKomadu" | "PoKvadratu";
  cenaPoKvadratu: number | null;
  cenovniRazredi: CenovniRazred[];
  dodaci: Dodatak[];
};

// Odgovor adrese /cena: 200 { cena } ili 400 { greska }.
type OdgovorCene = {
  cena?: number;
  greska?: string;
};

// Ista adresa kao u ProductGrid: u razvoju localhost:5010, na serveru ista adresa kao sajt.
// Ponovljeno namerno: zajednički fajl pravimo tek kad ista stvar zatreba na trećem mestu.
const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:5010" : "";

// PRIVREMENO: cene u bazi su izmišljene. Obrisati pre puštanja, kao i u ProductGrid.
const PRIKAZI_PROBNU_CENU = true;

// 1800 → "1.800", 950.5 → "950,5"
function formatirajIznos(iznos: number): string {
  return iznos.toLocaleString("sr-RS", { maximumFractionDigits: 2 });
}

type PriceCalculatorProps = {
  slug: string;
};

export default function PriceCalculator({ slug }: PriceCalculatorProps) {
  // Proizvod sa tiražima i dodacima, učitan iz API-ja.
  const [proizvod, setProizvod] = useState<Proizvod | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Stranica postoji od build-a, ali je proizvod posle toga isključen u bazi.
  const [notAvailable, setNotAvailable] = useState(false);

  // Šta je kupac izabrao.
  const [izabranaKolicina, setIzabranaKolicina] = useState<number | null>(null);
  // Mere su tekst jer polje može da bude prazno dok kupac kuca.
  const [sirinaCm, setSirinaCm] = useState("");
  const [visinaCm, setVisinaCm] = useState("");
  // ID-jevi izabranih dodataka.
  const [izabraniDodaci, setIzabraniDodaci] = useState<number[]>([]);

  // Cena koju je izračunao server. Browser je nikad ne računa sam.
  const [ukupnaCena, setUkupnaCena] = useState<number | null>(null);
  const [greskaCene, setGreskaCene] = useState<string | null>(null);
  const [racunaSe, setRacunaSe] = useState(false);

  // Efekat 1: učitava proizvod. [slug]: efekat koristi slug, pa React mora da zna da zavisi od njega.
  useEffect(() => {
    async function loadProduct() {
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

        const data: Proizvod = await response.json();
        setProizvod(data);

        // Odmah izaberemo najmanji tiraž, da se cena vidi bez klika.
        if (data.nacinObracuna === "PoKomadu" && data.cenovniRazredi.length > 0) {
          let najmanja = data.cenovniRazredi[0].kolicina;
          for (const razred of data.cenovniRazredi) {
            if (razred.kolicina < najmanja) {
              najmanja = razred.kolicina;
            }
          }
          setIzabranaKolicina(najmanja);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [slug]);

  // Efekat 2: traži cenu od servera kad god se promeni proizvod ili neki izbor.
  useEffect(() => {
    if (proizvod === null) {
      return;
    }

    const poKvadratu = proizvod.nacinObracuna === "PoKvadratu";
    let adresa = `${API_URL}/api/proizvodi/${proizvod.slug}/cena`;

    // Dok je neko polje prazno, nema šta da pitamo server.
    // Vrednosti 0 i negativne namerno šaljemo serveru: on je jedini izvor pravila.
    const meraJePrazna = poKvadratu && (sirinaCm === "" || visinaCm === "");

    if (poKvadratu) {
      adresa = `${adresa}?sirinaCm=${sirinaCm}&visinaCm=${visinaCm}`;
    } else {
      // Proizvod bez tiraža nema šta da se računa.
      if (izabranaKolicina === null) {
        return;
      }
      adresa = `${adresa}?kolicina=${izabranaKolicina}`;
    }

    // Svaki izabrani dodatak ide kao još jedno &dodatak=ID.
    for (const id of izabraniDodaci) {
      adresa = `${adresa}&dodatak=${id}`;
    }

    // Zastareo odgovor: kupac upiše 200, pa brzo 2000. Odgovor za 200 može da stigne
    // posle odgovora za 2000 i ostavio bi pogrešnu cenu. Zato cleanup ovog efekta
    // postavi zastareo = true, a stari odgovor posle toga ništa ne menja.
    let zastareo = false;

    async function izracunajCenu() {
      // Prazna mera: bez poziva servera, samo sklonimo staru cenu i grešku.
      // (setState u efektu ide unutar ove funkcije, koju poziva tajmer.)
      if (meraJePrazna) {
        setUkupnaCena(null);
        setGreskaCene(null);
        setRacunaSe(false);
        return;
      }

      setRacunaSe(true);

      try {
        const response = await fetch(adresa);

        if (response.ok) {
          const data: OdgovorCene = await response.json();
          if (zastareo) {
            return;
          }
          setUkupnaCena(data.cena ?? null);
          setGreskaCene(null);
          return;
        }

        if (response.status === 400) {
          // Naša poruka ima polje greska. Kad ASP.NET sam odbije vrednost
          // (npr. 85.5 nije ceo broj), oblik je drugačiji, pa nema tog polja.
          const data: OdgovorCene = await response.json();
          if (zastareo) {
            return;
          }
          setUkupnaCena(null);
          setGreskaCene(data.greska ?? "Proverite unete vrednosti.");
          return;
        }

        if (zastareo) {
          return;
        }
        setUkupnaCena(null);
        setGreskaCene("Cena trenutno nije dostupna. Pokušajte ponovo.");
      } catch {
        if (zastareo) {
          return;
        }
        setUkupnaCena(null);
        setGreskaCene("Cena trenutno nije dostupna. Pokušajte ponovo.");
      } finally {
        if (!zastareo) {
          setRacunaSe(false);
        }
      }
    }

    // Kašnjenje (debounce): kupac kuca mere, pa ne pitamo server posle svakog slova,
    // nego tek kad prestane da kuca na 400 ms. Klik na tiraž ili dodatak ide odmah,
    // a isto i brisanje cene kad je mera prazna.
    const kasnjenje = poKvadratu && !meraJePrazna ? 400 : 0;
    const tajmer = setTimeout(izracunajCenu, kasnjenje);

    return () => {
      clearTimeout(tajmer);
      zastareo = true;
    };
  }, [proizvod, izabranaKolicina, sirinaCm, visinaCm, izabraniDodaci]);

  // Klik na checkbox: dodatak se doda u listu ili izbaci iz nje.
  function promeniDodatak(id: number) {
    if (izabraniDodaci.includes(id)) {
      setIzabraniDodaci(izabraniDodaci.filter((izabranId) => izabranId !== id));
    } else {
      setIzabraniDodaci([...izabraniDodaci, id]);
    }
  }

  // 1. Čekamo odgovor: sivi pravougaonici umesto kalkulatora.
  if (loading) {
    return (
      <div className="max-w-md animate-pulse">
        <div className="h-4 w-20 bg-line" />
        <div className="mt-3 h-10 w-full bg-line" />
        <div className="mt-2 h-10 w-full bg-line" />
        <div className="mt-8 h-9 w-40 bg-line" />
      </div>
    );
  }

  // 2. Proizvod više nije u ponudi.
  if (notAvailable) {
    return <p className="text-ink-muted">Ovaj proizvod trenutno nije u ponudi.</p>;
  }

  // 3. API ne radi. "proizvod === null" je tu i zbog TypeScript-a:
  //    posle ove provere on zna da proizvod sigurno postoji.
  if (error || proizvod === null) {
    return (
      <p className="text-ink-muted">
        Cena trenutno nije dostupna. Osvežite stranicu ili pokušajte malo kasnije.
      </p>
    );
  }

  // 4. Proizvod bez cene.
  if (proizvod.nacinObracuna === "PoKvadratu" && proizvod.cenaPoKvadratu === null) {
    return <p className="text-ink-muted">Cena uskoro</p>;
  }

  if (proizvod.nacinObracuna === "PoKomadu" && proizvod.cenovniRazredi.length === 0) {
    return <p className="text-ink-muted">Cena uskoro</p>;
  }

  const meraNijeUpisana = sirinaCm === "" || visinaCm === "";
  const poljeStil = "w-full rounded border border-line bg-paper px-3 py-2";

  // 5. Kalkulator.
  return (
    <div className="max-w-md">
      {proizvod.nacinObracuna === "PoKomadu" && (
        <fieldset>
          <legend className="pb-2 text-sm text-ink-muted">Količina</legend>
          <div className="border-t border-line">
            {proizvod.cenovniRazredi.map((razred) => (
              <label
                key={razred.kolicina}
                className={`flex cursor-pointer items-center gap-3 border-b border-line px-2 py-3 ${
                  izabranaKolicina === razred.kolicina ? "bg-surface" : ""
                }`}
              >
                <input
                  type="radio"
                  name="kolicina"
                  className="h-4 w-4 accent-brand"
                  checked={izabranaKolicina === razred.kolicina}
                  onChange={() => setIzabranaKolicina(razred.kolicina)}
                />
                <span>{razred.kolicina.toLocaleString("sr-RS")} kom</span>
                <span className="ml-auto font-semibold">{formatirajIznos(razred.cena)} RSD</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {proizvod.nacinObracuna === "PoKvadratu" && proizvod.cenaPoKvadratu !== null && (
        <fieldset>
          <legend className="pb-2 text-sm text-ink-muted">Mera</legend>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="block pb-1 text-sm">Širina (cm)</span>
              <input
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                className={poljeStil}
                value={sirinaCm}
                onChange={(event) => setSirinaCm(event.target.value)}
              />
            </label>
            <label className="block">
              <span className="block pb-1 text-sm">Visina (cm)</span>
              <input
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                className={poljeStil}
                value={visinaCm}
                onChange={(event) => setVisinaCm(event.target.value)}
              />
            </label>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            {formatirajIznos(proizvod.cenaPoKvadratu)} RSD/m², računa se najmanje 1 m².
          </p>
          {meraNijeUpisana && (
            <p className="mt-1 text-sm text-ink-muted">Upišite širinu i visinu u centimetrima.</p>
          )}
        </fieldset>
      )}

      {proizvod.dodaci.length > 0 && (
        <fieldset className="mt-6">
          <legend className="pb-2 text-sm text-ink-muted">Dodaci</legend>
          {proizvod.dodaci.map((dodatak) => (
            <div key={dodatak.id} className="flex items-center gap-3 py-1.5">
              {/* shadcn Checkbox: izgleda isto u svakom browseru. id + htmlFor povezuju tekst sa kvačicom,
                  pa klik na tekst takođe uključi dodatak. */}
              <Checkbox
                id={`dodatak-${dodatak.id}`}
                checked={izabraniDodaci.includes(dodatak.id)}
                onCheckedChange={() => promeniDodatak(dodatak.id)}
              />
              <label htmlFor={`dodatak-${dodatak.id}`} className="cursor-pointer">
                {dodatak.naziv} (+{formatirajIznos(dodatak.procenatPovecanja)}%)
              </label>
            </div>
          ))}
        </fieldset>
      )}

      {/* Ukupnu cenu računa server. Dok čekamo novi odgovor, stara ostaje, samo prigušena. */}
      <div className="mt-8 border-t border-line pt-4">
        <p className="text-sm text-ink-muted">Ukupno</p>
        <p
          className={`font-heading text-[28px] leading-8 font-bold md:text-[36px] md:leading-10 ${
            racunaSe ? "opacity-50" : ""
          }`}
        >
          {ukupnaCena !== null ? `${formatirajIznos(ukupnaCena)} RSD` : "—"}
        </p>
        {greskaCene !== null && <p className="mt-2 text-red-700">{greskaCene}</p>}
        <p className="mt-2 text-sm text-ink-muted">
          Prodavac nije u sistemu PDV-a. Dostava nije uključena u cenu.
        </p>
        {PRIKAZI_PROBNU_CENU && <p className="text-sm text-ink-muted">probna cena</p>}
      </div>
    </div>
  );
}
