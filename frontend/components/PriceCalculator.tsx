"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, CreditCard, PenTool, Truck, Upload } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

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

const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:5010" : "";

// PRIVREMENO: cene u bazi su izmišljene. Obrisati pre puštanja, kao i u ProductGrid i HeroCalculator.
const PRIKAZI_PROBNU_CENU = true;

// PRIVREMENO: podrazumevane popularne mere dok tata ne odredi tačne mere po proizvodu u bazi.
const POPULARNE_MERE = [
  { sirina: "100", visina: "50", label: "100 × 50" },
  { sirina: "150", visina: "100", label: "150 × 100" },
  { sirina: "200", visina: "100", label: "200 × 100" },
  { sirina: "300", visina: "100", label: "300 × 100" },
  { sirina: "300", visina: "150", label: "300 × 150" },
];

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
  const [notAvailable, setNotAvailable] = useState(false);

  // Šta je kupac izabrao.
  const [izabranaKolicina, setIzabranaKolicina] = useState<number | null>(null);
  const [sirinaCm, setSirinaCm] = useState("200");
  const [visinaCm, setVisinaCm] = useState("100");
  const [svojaMera, setSvojaMera] = useState(false);
  const [izabraniDodaci, setIzabraniDodaci] = useState<number[]>([]);
  const [izborFajla, setIzborFajla] = useState<"fajl" | "dizajner">("fajl");

  // Cena koju je izračunao .NET server. Browser je nikad ne računa sam.
  const [ukupnaCena, setUkupnaCena] = useState<number | null>(null);
  const [greskaCene, setGreskaCene] = useState<string | null>(null);
  const [racunaSe, setRacunaSe] = useState(false);

  // Efekat 1: učitava proizvod iz API-ja i preuzima mere iz URL-a ako je kupac došao sa početne.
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

        if (data.nacinObracuna === "PoKvadratu") {
          const parametri = new URLSearchParams(window.location.search);
          const urlSirina = parametri.get("sirinaCm");
          const urlVisina = parametri.get("visinaCm");

          if (urlSirina && urlVisina) {
            setSirinaCm(urlSirina);
            setVisinaCm(urlVisina);
            const jePopularna = POPULARNE_MERE.some(
              (m) => m.sirina === urlSirina && m.visina === urlVisina
            );
            setSvojaMera(!jePopularna);
          }
        }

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

  // Efekat 2: traži cenu od .NET servera kad god se promeni proizvod ili neki izbor.
  useEffect(() => {
    if (proizvod === null) {
      return;
    }

    const poKvadratu = proizvod.nacinObracuna === "PoKvadratu";
    let adresa = `${API_URL}/api/proizvodi/${proizvod.slug}/cena`;

    const meraJePrazna = poKvadratu && (sirinaCm === "" || visinaCm === "");

    if (poKvadratu) {
      adresa = `${adresa}?sirinaCm=${sirinaCm}&visinaCm=${visinaCm}`;
    } else {
      if (izabranaKolicina === null) {
        return;
      }
      adresa = `${adresa}?kolicina=${izabranaKolicina}`;
    }

    for (const id of izabraniDodaci) {
      adresa = `${adresa}&dodatak=${id}`;
    }

    // Zaštita od zastarelog odgovora (race condition): ako kupac brzo menja unos,
    // cleanup postavlja zastareo = true i stariji odgovor koji stigne kasnije se odbacuje.
    let zastareo = false;

    async function izracunajCenu() {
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
          if (zastareo) return;
          setUkupnaCena(data.cena ?? null);
          setGreskaCene(null);
          return;
        }

        if (response.status === 400) {
          const data: OdgovorCene = await response.json();
          if (zastareo) return;
          setUkupnaCena(null);
          setGreskaCene(data.greska ?? "Proverite unete vrednosti.");
          return;
        }

        if (zastareo) return;
        setUkupnaCena(null);
        setGreskaCene("Cena trenutno nije dostupna. Pokušajte ponovo.");
      } catch {
        if (zastareo) return;
        setUkupnaCena(null);
        setGreskaCene("Cena trenutno nije dostupna. Pokušajte ponovo.");
      } finally {
        if (!zastareo) {
          setRacunaSe(false);
        }
      }
    }

    // Debounce: čekamo 400 ms samo kad kupac ručno kuca svoju meru; klik na dugme ide odmah.
    const kasnjenje = poKvadratu && svojaMera && !meraJePrazna ? 400 : 0;
    const tajmer = setTimeout(izracunajCenu, kasnjenje);

    return () => {
      clearTimeout(tajmer);
      zastareo = true;
    };
  }, [proizvod, izabranaKolicina, sirinaCm, visinaCm, svojaMera, izabraniDodaci]);

  function promeniDodatak(id: number) {
    if (izabraniDodaci.includes(id)) {
      setIzabraniDodaci(izabraniDodaci.filter((izabranId) => izabranId !== id));
    } else {
      setIzabraniDodaci([...izabraniDodaci, id]);
    }
  }

  // 1. Čekamo odgovor API-ja: skeleton.
  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-28 w-full rounded-xl bg-surface" />
        <div className="grid grid-cols-3 gap-2.5">
          <div className="h-16 rounded-lg bg-surface" />
          <div className="h-16 rounded-lg bg-surface" />
          <div className="h-16 rounded-lg bg-surface" />
        </div>
        <div className="h-12 w-full rounded-xl bg-surface" />
      </div>
    );
  }

  // 2. Proizvod više nije u ponudi.
  if (notAvailable) {
    return <p className="text-ink-muted">Ovaj proizvod trenutno nije u ponudi.</p>;
  }

  // 3. Greška u komunikaciji sa API-jem.
  if (error || proizvod === null) {
    return (
      <p className="text-ink-muted">
        Cena trenutno nije dostupna. Osvežite stranicu ili pokušajte malo kasnije.
      </p>
    );
  }

  // 4. Proizvod bez unete cene u bazi.
  if (
    (proizvod.nacinObracuna === "PoKvadratu" && proizvod.cenaPoKvadratu === null) ||
    (proizvod.nacinObracuna === "PoKomadu" && proizvod.cenovniRazredi.length === 0)
  ) {
    return <p className="text-ink-muted">Cena uskoro</p>;
  }

  const poKvadratu = proizvod.nacinObracuna === "PoKvadratu";
  const imaDodatke = proizvod.dodaci.length > 0;
  const brojKorakaFajla = imaDodatke ? 3 : 2;

  // Ukupan procenat izabranih dodataka, samo za informativnu liniju ispod cene.
  const zbirProcenata = proizvod.dodaci
    .filter((d) => izabraniDodaci.includes(d.id))
    .reduce((zbir, d) => zbir + d.procenatPovecanja, 0);

  let detaljObracuna = "";
  if (poKvadratu && proizvod.cenaPoKvadratu !== null) {
    const s = Number(sirinaCm);
    const v = Number(visinaCm);
    if (Number.isInteger(s) && Number.isInteger(v) && s > 0 && v > 0) {
      const povrsina = (s * v) / 10000;
      const povrsinaTekst = povrsina.toLocaleString("sr-RS", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      detaljObracuna = `${povrsinaTekst} m² × ${formatirajIznos(proizvod.cenaPoKvadratu)} RSD/m²`;
      if (povrsina < 1) {
        detaljObracuna += " (minimum 1 m²)";
      }
    }
  } else if (!poKvadratu && izabranaKolicina !== null && ukupnaCena !== null) {
    const poKomadu = ukupnaCena / izabranaKolicina;
    detaljObracuna = `${izabranaKolicina.toLocaleString("sr-RS")} kom · ${formatirajIznos(poKomadu)} RSD/kom`;
  }

  if (detaljObracuna && zbirProcenata > 0) {
    detaljObracuna += ` + dodaci ${formatirajIznos(zbirProcenata)}%`;
  }

  return (
    <div className="space-y-6">
      {/* Kutija sa cenom na vrhu: cenu uvek računa .NET server */}
      <div className="rounded-xl bg-surface p-5">
        <p
          className={`font-heading text-[34px] leading-10 font-bold text-ink tabular-nums transition-opacity sm:text-[38px] ${
            racunaSe ? "opacity-50" : ""
          }`}
        >
          {ukupnaCena !== null ? `${formatirajIznos(ukupnaCena)} RSD` : "Unesite mere"}
        </p>

        {greskaCene !== null ? (
          <p className="mt-1.5 text-sm font-medium text-destructive">{greskaCene}</p>
        ) : (
          detaljObracuna && <p className="mt-1 text-sm text-ink-soft">{detaljObracuna}</p>
        )}

        <p className="mt-1.5 text-xs leading-5 text-ink-muted">
          Cena bez PDV-a (prodavac nije u sistemu PDV-a). Dostava nije uključena.
          {PRIKAZI_PROBNU_CENU ? " · probna cena" : ""}
        </p>
      </div>

      {/* Korak 1: Mera (po m²) ili Količina (po komadu) */}
      {poKvadratu && proizvod.cenaPoKvadratu !== null && (
        <fieldset>
          <legend className="mb-2.5 font-heading text-base font-bold text-ink">1. Mera</legend>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {POPULARNE_MERE.map((mera) => {
              const aktivna =
                !svojaMera && sirinaCm === mera.sirina && visinaCm === mera.visina;
              const povrsina = (Number(mera.sirina) * Number(mera.visina)) / 10000;
              return (
                <button
                  key={mera.label}
                  type="button"
                  onClick={() => {
                    setSvojaMera(false);
                    setSirinaCm(mera.sirina);
                    setVisinaCm(mera.visina);
                  }}
                  className={`cursor-pointer rounded-lg border p-3 text-center transition-colors ${
                    aktivna
                      ? "border-[1.5px] border-brand bg-brand-soft text-ink"
                      : "border-line bg-paper text-ink hover:border-field-border"
                  }`}
                >
                  <span className="block text-sm font-bold">{mera.label} cm</span>
                  <span className="mt-0.5 block text-xs text-ink-muted">
                    {povrsina.toLocaleString("sr-RS", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{" "}
                    m²
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSvojaMera(true)}
              className={`cursor-pointer rounded-lg border p-3 text-center transition-colors ${
                svojaMera
                  ? "border-[1.5px] border-brand bg-brand-soft text-ink"
                  : "border-line bg-paper text-ink hover:border-field-border"
              }`}
            >
              <span className="block text-sm font-bold">Svoja mera</span>
              <span className="mt-0.5 block text-xs text-ink-muted">upišite cm</span>
            </button>
          </div>

          {svojaMera && (
            <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-line bg-surface/60 p-3.5">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-ink-muted">Širina (cm)</span>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={sirinaCm}
                  onChange={(event) => setSirinaCm(event.target.value)}
                  className="bg-paper tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-ink-muted">Visina (cm)</span>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={visinaCm}
                  onChange={(event) => setVisinaCm(event.target.value)}
                  className="bg-paper tabular-nums"
                />
              </label>
            </div>
          )}
        </fieldset>
      )}

      {!poKvadratu && (
        <fieldset>
          <legend className="mb-2.5 font-heading text-base font-bold text-ink">
            1. Količina
          </legend>
          <div className="grid grid-cols-2 gap-2.5">
            {proizvod.cenovniRazredi.map((razred) => {
              const aktivan = izabranaKolicina === razred.kolicina;
              const cenaPoKomadu = razred.cena / razred.kolicina;
              return (
                <button
                  key={razred.kolicina}
                  type="button"
                  onClick={() => setIzabranaKolicina(razred.kolicina)}
                  className={`cursor-pointer rounded-lg border p-3.5 text-left transition-colors ${
                    aktivan
                      ? "border-[1.5px] border-brand bg-brand-soft"
                      : "border-line bg-paper hover:border-field-border"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-ink">
                      {razred.kolicina.toLocaleString("sr-RS")} kom
                    </span>
                    <span className="font-heading text-base font-bold text-ink">
                      {formatirajIznos(razred.cena)} RSD
                    </span>
                  </div>
                  <span className="mt-1 block text-xs text-ink-muted">
                    {formatirajIznos(cenaPoKomadu)} RSD po komadu
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Korak 2: Dodaci (samo ako ih proizvod ima u bazi) */}
      {imaDodatke && (
        <fieldset>
          <legend className="mb-2.5 font-heading text-base font-bold text-ink">2. Dodaci</legend>
          <div className="space-y-2">
            {proizvod.dodaci.map((dodatak) => (
              <div
                key={dodatak.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-line px-3.5 py-3"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    id={`dodatak-${dodatak.id}`}
                    checked={izabraniDodaci.includes(dodatak.id)}
                    onCheckedChange={() => promeniDodatak(dodatak.id)}
                  />
                  <label
                    htmlFor={`dodatak-${dodatak.id}`}
                    className="cursor-pointer text-sm font-medium text-ink"
                  >
                    {dodatak.naziv}
                  </label>
                </div>
                <span className="text-sm font-semibold text-ink-muted">
                  +{formatirajIznos(dodatak.procenatPovecanja)}%
                </span>
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {/* Korak 2/3: Fajl za štampu (UI priprema za fazu uploada i automatske provere) */}
      <fieldset>
        <legend className="mb-2.5 font-heading text-base font-bold text-ink">
          {brojKorakaFajla}. Fajl za štampu
        </legend>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setIzborFajla("fajl")}
            className={`cursor-pointer rounded-lg border p-3.5 text-left transition-colors ${
              izborFajla === "fajl"
                ? "border-[1.5px] border-brand bg-brand-soft"
                : "border-line bg-paper hover:border-field-border"
            }`}
          >
            <Upload className="mb-1.5 size-4 text-brand" />
            <span className="block text-sm font-bold text-ink">Imam fajl</span>
            <span className="mt-0.5 block text-xs text-ink-muted">PDF, JPG, PNG, TIFF</span>
          </button>

          <button
            type="button"
            onClick={() => setIzborFajla("dizajner")}
            className={`cursor-pointer rounded-lg border p-3.5 text-left transition-colors ${
              izborFajla === "dizajner"
                ? "border-[1.5px] border-brand bg-brand-soft"
                : "border-line bg-paper hover:border-field-border"
            }`}
          >
            <PenTool className="mb-1.5 size-4 text-brand" />
            <span className="block text-sm font-bold text-ink">Napravi u dizajneru</span>
            <span className="mt-0.5 block text-xs text-ink-muted">Platno u pravoj meri</span>
          </button>
        </div>

        {izborFajla === "fajl" ? (
          <div className="mt-3 rounded-xl border border-dashed border-field-border bg-surface/40 p-5 text-center">
            <p className="text-sm font-semibold text-ink">Slanje i automatska provera fajla</p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              Ovaj korak uključujemo u sledećoj fazi razvoja, kada povežemo proveru rezolucije i
              dimenzija na serveru.
            </p>
          </div>
        ) : (
          <div className="mt-3 rounded-xl border border-line bg-surface/40 p-5 text-center">
            <p className="text-sm text-ink-soft">
              Platno će automatski biti podešeno na izabrane dimenzije sa napustom.
            </p>
            <Link
              href="/dizajner"
              className="mt-3 inline-block rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/85"
            >
              Otvori online dizajner
            </Link>
          </div>
        )}
      </fieldset>

      {/* Glavno dugme Dodaj u korpu (uključuje se kad fajl prođe proveru) */}
      <div>
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl bg-line px-5 py-3.5 text-base font-semibold text-ink-muted"
        >
          Dodaj u korpu
        </button>
        <p className="mt-1.5 text-center text-xs text-ink-muted">
          Dugme se uključuje kad fajl prođe proveru.
        </p>
      </div>

      {/* Kratke informacije o izradi, dostavi i plaćanju */}
      <div className="divide-y divide-line rounded-xl border border-line bg-paper text-sm">
        <div className="flex items-start gap-3 p-3.5">
          <Clock className="mt-0.5 size-4 shrink-0 text-ink-muted" />
          <p className="text-ink-soft">
            <strong className="text-ink">Brza izrada</strong> po obimu posla, posle odobrenja fajla
          </p>
        </div>
        <div className="flex items-start gap-3 p-3.5">
          <Truck className="mt-0.5 size-4 shrink-0 text-ink-muted" />
          <p className="text-ink-soft">
            <strong className="text-ink">Dostava kurirom</strong> (plaća se kuriru) ili lično
            preuzimanje u Jagodini
          </p>
        </div>
        <div className="flex items-start gap-3 p-3.5">
          <CreditCard className="mt-0.5 size-4 shrink-0 text-ink-muted" />
          <p className="text-ink-soft">
            <strong className="text-ink">Pouzeće</strong>, predračun za firme, uskoro i kartica
          </p>
        </div>
      </div>

      {/* Fiksirana donja traka na telefonu: cena sa servera + Dodaj u korpu */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-line bg-paper px-4 py-3 shadow-lg lg:hidden">
        <div>
          <p className="font-heading text-2xl leading-7 font-bold text-ink tabular-nums">
            {ukupnaCena !== null ? `${formatirajIznos(ukupnaCena)} RSD` : "Unesite mere"}
          </p>
          <p className="text-xs text-ink-muted">
            {PRIKAZI_PROBNU_CENU ? "probna cena · " : ""}bez PDV-a
          </p>
        </div>
        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-xl bg-line px-5 py-3 text-sm font-semibold text-ink-muted"
        >
          Dodaj u korpu
        </button>
      </div>
    </div>
  );
}
