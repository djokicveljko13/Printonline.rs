"use client";

import { Fragment, useEffect, useRef } from "react";

// Tekst o Grafo dizajnu na prvom ekranu početne. Tekst je Veljkov.
// Pri otvaranju sajta reči izlaze iza nevidljive maske, red po red, a na
// kraju zelen potez markera podvuče "Grafo dizajn". Ceo pokret je u CSS-u
// (globals.css, klase reveal-... i about-marker) i računa vreme od otvaranja
// stranice, isto kao uvod sa znakom P, pa tekst kreće tek kad uvod nestane.
// JavaScript ovde samo izmeri koja reč je u kom redu, da reči istog reda
// krenu zajedno. Bez JavaScript-a tekst se otkrije ceo odjednom.

// Svaku reč stavi u svoju masku. Razmak ide između maski, da se red lomi kao u običnom tekstu.
function RevealWords({ text }: { text: string }) {
  const words = text.split(" ");

  return words.map((word, index) => (
    <Fragment key={index}>
      <span className="reveal-mask">
        <span className="reveal-word">{word}</span>
      </span>{" "}
    </Fragment>
  ));
}

export default function HeroAbout() {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (paragraph === null) {
      return;
    }

    // Gde se lomi red zavisi od fonta, pa merimo tek kad se font učita.
    document.fonts.ready.then(() => {
      // Maske sa istim vrhom su u istom redu i dobijaju isti broj reda (--row).
      let row = -1;
      let lastTop: number | null = null;

      paragraph.querySelectorAll<HTMLElement>(".reveal-mask").forEach((mask) => {
        if (mask.offsetTop !== lastTop) {
          row = row + 1;
          lastTop = mask.offsetTop;
        }
        mask.style.setProperty("--row", String(row));
      });

      // Broj redova određuje kada marker kreće: posle poslednjeg reda.
      paragraph.style.setProperty("--rows", String(row + 1));
    });
  }, []);

  return (
    <p ref={paragraphRef} className="mt-6 max-w-[42ch] text-[18px] leading-7 text-white/78">
      <RevealWords text="PrintOnline donosi iskustvo štamparije" />
      {/* "Grafo dizajn" i zarez su u istoj masci, da se zarez ne prelomi u novi red. */}
      <span className="reveal-mask">
        <span className="reveal-word">
          <span className="about-marker">Grafo dizajn</span>,
        </span>
      </span>{" "}
      <RevealWords text="koja od 2008. godine pruža usluge štampe različitih formata, sada dostupne i online." />
    </p>
  );
}
