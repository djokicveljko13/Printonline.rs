"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Zelena samolepljiva folija preko naslova "Na čemu štampamo".
// Prati skrol dok vrh trake prođe od 85% do 55% visine ekrana (~250 px na telefonu),
// bez zaključavanja skrola i nikad ne pokriva kartice proizvoda.
export default function FoilRevealHeading() {
  const trakaRef = useRef<HTMLDivElement>(null);
  const [faza, setFaza] = useState(0);
  const [dimenzije, setDimenzije] = useState({ sirina: 1216, visina: 100 });
  const [otkriveno, setOtkriveno] = useState(false);

  useEffect(() => {
    const traka = trakaRef.current;
    if (!traka) return;

    function izmeri() {
      if (!traka) return;
      const sirina = traka.offsetWidth;
      const visina = traka.offsetHeight;
      if (sirina > 0 && visina > 0) {
        setDimenzije((prev) =>
          prev.sirina === sirina && prev.visina === visina ? prev : { sirina, visina }
        );
      }
    }

    const posmatrac = new ResizeObserver(izmeri);
    posmatrac.observe(traka);

    let cekaFrejm = false;
    let pocetniFrejm = 0;

    // Smanjeno kretanje na uređaju: odmah prikaži otkriveno stanje.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pocetniFrejm = requestAnimationFrame(() => setFaza(1));
      return () => {
        cancelAnimationFrame(pocetniFrejm);
        posmatrac.disconnect();
      };
    }

    function izracunajFazu() {
      if (!traka) return;
      const polozaj = traka.getBoundingClientRect().top / window.innerHeight;
      const novaFaza = Math.min(1, Math.max(0, (0.85 - polozaj) / 0.3));
      setFaza(novaFaza);
    }

    function naSkrol() {
      if (cekaFrejm) return;
      cekaFrejm = true;
      requestAnimationFrame(() => {
        cekaFrejm = false;
        izracunajFazu();
      });
    }

    pocetniFrejm = requestAnimationFrame(() => {
      izmeri();
      izracunajFazu();
    });
    window.addEventListener("scroll", naSkrol, { passive: true });

    return () => {
      cancelAnimationFrame(pocetniFrejm);
      window.removeEventListener("scroll", naSkrol);
      posmatrac.disconnect();
    };
  }, []);

  const aktivnaFaza = otkriveno ? 1 : faza;
  const { sirina, visina } = dimenzije;

  // Glatko kretanje (smoothstep) i linija pregiba pod 45°.
  const glatko = aktivnaFaza * aktivnaFaza * (3 - 2 * aktivnaFaza);
  const kPocetak = sirina - 36;
  const kKraj = -visina + 26;
  const k = kPocetak + (kKraj - kPocetak) * glatko;

  const predKraj = Math.min(1, Math.max(0, (aktivnaFaza - 0.8) / 0.2));
  const punaPoledjina = visina * 0.55;
  const sirinaPoledjine = punaPoledjina + (9 - punaPoledjina) * predKraj;

  const visinaOdignutog = Math.min(visina, sirina - k);
  const rub = Math.min(sirinaPoledjine, visinaOdignutog);

  const pregib = (sirina - k) / Math.SQRT2;
  const dubina = sirinaPoledjine / Math.SQRT2;

  const px = (broj: number) => `${Math.round(broj * 10) / 10}px`;

  const zalepljeno = `polygon(0px 0px, ${px(k)} 0px, ${px(k + visina)} ${px(visina)}, 0px ${px(visina)})`;
  const odignuto = `polygon(${px(k)} 0px, ${px(k)} ${px(rub)}, ${px(k + visinaOdignutog - rub)} ${px(visinaOdignutog)}, ${px(k + visinaOdignutog)} ${px(visinaOdignutog)})`;
  const senka = `linear-gradient(225deg, rgba(0, 0, 0, 0) ${px(pregib - 10)}, rgba(0, 0, 0, 0.16) ${px(pregib)}, rgba(0, 0, 0, 0) ${px(pregib)})`;
  const poledjina = `linear-gradient(225deg, #7CC39B ${px(pregib)}, #D7EFE1 ${px(pregib + dubina * 0.4)}, #B4DCC4 ${px(pregib + dubina)})`;

  return (
    <div className="relative bg-paper">
      {/* Pravi naslov kataloga: uvek je u stranici, folija ga samo pokriva. */}
      <div
        ref={trakaRef}
        onFocus={() => setOtkriveno(true)}
        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-7"
      >
        <h2 className="font-heading text-[32px] leading-[1.1] font-bold text-ink md:text-[40px]">
          Na čemu štampamo
        </h2>
        <Link
          href="/proizvodi"
          className="rounded-lg bg-brand-soft px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          Svi proizvodi
        </Link>
      </div>

      {/* Uska senka ispod pregiba */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: senka }}
      />

      {/* Deo folije koji je još zalepljen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 50%), var(--color-brand)",
          clipPath: zalepljeno,
        }}
      />

      {/* Odignuti deo: svetlija poleđina sa senkom */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ filter: "drop-shadow(-2px 3px 3px rgba(0, 0, 0, 0.25))" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: poledjina, clipPath: odignuto }}
        />
      </div>
    </div>
  );
}
