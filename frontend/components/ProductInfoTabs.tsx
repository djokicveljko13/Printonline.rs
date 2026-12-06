"use client";

import { useState } from "react";

type ProductInfoTabsProps = {
  opis: string;
  nacinObracuna: "PoKomadu" | "PoKvadratu";
};

const CESTA_PITANJA = [
  {
    pitanje: "Šta ako moj fajl ne prođe automatsku proveru?",
    odgovor:
      "Odmah na ekranu dobijate jasno objašnjenje šta treba popraviti (npr. premala rezolucija ili pogrešan odnos stranica). Porudžbina se ne šalje dok fajl nije dobar, a ako nešto primeti naš štampar pre puštanja u mašinu, javljamo vam mejlom sa linkom za slanje ispravljenog fajla.",
  },
  {
    pitanje: "Da li mogu da napravim dizajn direktno na sajtu?",
    odgovor:
      "Da. Ako nemate gotov fajl, u online dizajneru birate tekst, slike i pozadinu na platnu koje je već podešeno na tačne dimenzije izabranog proizvoda, sa napustom i sigurnom zonom.",
  },
  {
    pitanje: "Kako funkcioniše dostava i plaćanje?",
    odgovor:
      "Porudžbinu šaljemo kurirskom službom na vašu adresu (dostavu plaćate kuriru) ili je možete preuzeti lično u našoj štampariji u Jagodini, Narodnog fronta 40. Plaćanje je pouzećem, a za firme i po predračunu.",
  },
];

export default function ProductInfoTabs({ opis, nacinObracuna }: ProductInfoTabsProps) {
  const [aktivanTab, setAktivanTab] = useState<"opis" | "priprema" | "dostava">("opis");

  const tabovi = [
    { id: "opis" as const, naziv: "Opis" },
    { id: "priprema" as const, naziv: "Priprema fajla" },
    { id: "dostava" as const, naziv: "Dostava i plaćanje" },
  ];

  const poKvadratu = nacinObracuna === "PoKvadratu";

  return (
    <div className="mt-10 space-y-12">
      {/* Informacije o proizvodu u 3 taba */}
      <div>
        <h2 className="font-heading text-2xl leading-8 font-bold text-ink">
          Informacije o proizvodu
        </h2>

        <div className="mt-4 flex flex-wrap gap-2 rounded-xl bg-surface p-1.5">
          {tabovi.map((tab) => {
            const aktivan = aktivanTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAktivanTab(tab.id)}
                className={`cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  aktivan
                    ? "bg-ink text-white"
                    : "text-ink-soft hover:bg-paper hover:text-ink"
                }`}
              >
                {tab.naziv}
              </button>
            );
          })}
        </div>

        <div className="mt-6 text-base leading-7 text-ink-soft">
          {aktivanTab === "opis" && (
            <div className="space-y-4">
              <p className="max-w-prose">{opis}</p>
              <div className="rounded-xl border border-line bg-surface/60 p-4 text-sm text-ink-muted">
                {poKvadratu
                  ? "Cena se računa po tačnoj površini koju unesete (širina × visina), uz minimalan obračun od 1 m²."
                  : "Štampa se u fiksnim tiražima. Veća količina donosi nižu cenu po komadu."}
              </div>
            </div>
          )}

          {aktivanTab === "priprema" && (
            <ul className="space-y-2.5">
              <li>
                <strong className="text-ink">Dozvoljeni formati:</strong> PDF, JPG, PNG, TIFF i PSD.
              </li>
              <li>
                <strong className="text-ink">Rezolucija:</strong>{" "}
                {poKvadratu
                  ? "za veliki format preporučujemo 100 do 150 DPI u razmeri 1:1 (za bilborde je dovoljno i manje jer se gledaju iz daljine)."
                  : "za vizit karte, flajere i plakate preporučujemo 300 DPI u razmeri 1:1."}
              </li>
              <li>
                <strong className="text-ink">Napust (bleed):</strong>{" "}
                {poKvadratu
                  ? "ostavite važne natpise i logotipe bar 3 cm od ivice, posebno ako birate ringlovanje ili porub."
                  : "dodajte po 2 do 3 mm napusta sa svake strane i držite tekst bar 4 mm unutar linije reza."}
              </li>
              <li>
                <strong className="text-ink">Dvostruka provera:</strong> sajt proverava dimenzije i
                rezoluciju odmah pri slanju, a pre ulaska u mašinu fajl pregleda i naš štampar.
              </li>
            </ul>
          )}

          {aktivanTab === "dostava" && (
            <ul className="space-y-2.5">
              <li>
                <strong className="text-ink">Rok izrade:</strong> manje porudžbine često šaljemo već
                sutradan, a veće po dogovorenom obimu posla posle odobrenja fajla.
              </li>
              <li>
                <strong className="text-ink">Dostava:</strong> kurirskom službom na teritoriji cele
                Srbije (dostavu plaća kupac kuriru) ili besplatno lično preuzimanje u Jagodini,
                Narodnog fronta 40.
              </li>
              <li>
                <strong className="text-ink">Plaćanje:</strong> pouzećem prilikom preuzimanja, po
                predračunu za firme, a uskoro i platnom karticom.
              </li>
              <li>
                <strong className="text-ink">PDV:</strong> prodavac nije u sistemu PDV-a, pa je
                prikazana cena konačna cena štampe.
              </li>
            </ul>
          )}
        </div>
      </div>

      {/* Česta pitanja (čist HTML details/summary) */}
      <div>
        <h2 className="font-heading text-2xl leading-8 font-bold text-ink">Česta pitanja</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {CESTA_PITANJA.map((stavka) => (
            <details key={stavka.pitanje} className="group py-4">
              <summary className="cursor-pointer list-none font-heading text-base font-semibold text-ink hover:text-brand">
                <span className="flex items-center justify-between gap-4">
                  <span>{stavka.pitanje}</span>
                  <span className="text-lg leading-none text-ink-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-2.5 max-w-prose text-[15px] leading-6 text-ink-muted">
                {stavka.odgovor}
              </p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
