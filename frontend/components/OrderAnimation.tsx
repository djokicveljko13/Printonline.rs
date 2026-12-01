"use client";

import { useEffect, useState } from "react";

// Primer porudžbine u vrhu početne, kao špil tabaka: svaka scena je jedan tabak.
// Kad se scena završi, gornji tabak izbledi, sledeći dođe napred, a onaj što je
// otišao vrati se (nevidljiv) na dno špila.
// Scene su slika postupka, a ne prava forma, zato u njima nema <input> ni <button>
// (pravo dugme bi dobilo fokus tastature, a ništa ne bi radilo).
// Pokret je u globals.css (klase deck-... i anim-...). Scena se iscrta iznova svaki put
// kad dođe na vrh, pa njene animacije same krenu od početka; delay() kaže kada, od početka scene.
// Probni podaci: mere, cena, fajl i podaci kupca su izmišljen primer.

// Rečenica na vrhu svakog tabaka, po jedna za svaku scenu.
const sceneTitles = [
  "Izaberite proizvod, upišite dimenzije i odmah vidite cenu.",
  "Otpremite fajl i on odmah prolazi proveru.",
  "Dodajte proizvod u korpu.",
  "Unesite svoje podatke i to je to.",
];

// Koliko dugo je jedna scena na vrhu špila, u milisekundama (3200 = 3,2 s), zajedno sa prelazom.
// Sav pokret unutar scene završava se do ~1,8 s, a ostatak je vreme za čitanje.
const sceneDuration = 3200;

// Koliko dugo gornji tabak bledi dok odlazi, pre nego što se vrati na dno špila.
const leaveDuration = 650;

// Kašnjenje animacije u milisekundama, računato od trenutka kad se scena pojavi.
function delay(milliseconds: number) {
  return { animationDelay: milliseconds + "ms" };
}

export default function OrderAnimation() {
  // Broj scene čiji je tabak na vrhu: 0, 1, 2 ili 3.
  const [scene, setScene] = useState(0);
  // Broj scene čiji tabak upravo odlazi (bledi), ili null kad nijedan ne odlazi.
  const [leavingScene, setLeavingScene] = useState<number | null>(null);

  // Svaki put kad se scena promeni: sačekaj sceneDuration, pa pošalji gornji tabak
  // da odlazi i dovedi sledeći na vrh. Posle poslednje scene krećemo ispočetka.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLeavingScene(scene);
      if (scene === sceneTitles.length - 1) {
        setScene(0);
      } else {
        setScene(scene + 1);
      }
    }, sceneDuration);

    // Čišćenje: ako scena ili komponenta nestane pre isteka vremena, poništi tajmer.
    return () => clearTimeout(timer);
  }, [scene]);

  // Kad tabak krene da odlazi: posle leaveDuration je izbledeo, pa ide na dno špila.
  useEffect(() => {
    if (leavingScene === null) {
      return;
    }

    const timer = setTimeout(() => {
      setLeavingScene(null);
    }, leaveDuration);

    return () => clearTimeout(timer);
  }, [leavingScene]);

  return (
    // Fiksna visina: tabaci leže jedan preko drugog (absolute), pa sami ne zauzimaju mesto.
    <div className="relative h-[460px] sm:h-[420px]">
      {sceneTitles.map((title, index) => {
        // Mesto u špilu: 0 je vrh, 3 je dno. Računa se od scene koja je sada na vrhu.
        const place = (index - scene + sceneTitles.length) % sceneTitles.length;
        const isLeaving = index === leavingScene;

        let placeClass = "deck-place-" + place;
        if (isLeaving) {
          placeClass = "deck-leaving";
        }

        // Sadržaj ima samo gornji tabak i onaj koji odlazi; ostali su prazni listovi.
        const showContent = place === 0 || isLeaving;

        return (
          <div key={title} className={"deck-sheet absolute inset-0 p-5 text-ink " + placeClass}>
            {showContent && (
              <div className="deck-content flex h-full flex-col px-2 sm:px-4">
                <p className="border-b border-line pb-3 font-heading text-[19px] leading-[25px] font-semibold">
                  {title}
                </p>
                <div className="flex flex-1 flex-col justify-center">
                  {index === 0 && <SizesScene />}
                  {index === 1 && <FileScene />}
                  {index === 2 && <CartScene />}
                  {index === 3 && <DetailsScene />}
                </div>
              </div>
            )}
            <CropMarks />
          </div>
        );
      })}
    </div>
  );
}

// Oznake za sečenje: u svakom uglu tabaka dve kratke linije, u produžetku ivica otiska.
// Otisak počinje 20 px od ivice tabaka (p-5), a linije staju 6 px pre njega.
function CropMarks() {
  return (
    <>
      <span className="absolute left-1 top-5 h-px w-2.5 bg-ink" />
      <span className="absolute left-5 top-1 h-2.5 w-px bg-ink" />
      <span className="absolute right-1 top-5 h-px w-2.5 bg-ink" />
      <span className="absolute right-5 top-1 h-2.5 w-px bg-ink" />
      <span className="absolute bottom-5 left-1 h-px w-2.5 bg-ink" />
      <span className="absolute bottom-1 left-5 h-2.5 w-px bg-ink" />
      <span className="absolute bottom-5 right-1 h-px w-2.5 bg-ink" />
      <span className="absolute bottom-1 right-5 h-2.5 w-px bg-ink" />
    </>
  );
}

// Slika koju kupac u primeru otprema: izlog cvećare (crtež, ne fotografija).
// Odnos 3:2, isti kao 150 × 100 cm.
function ShopWindowPicture() {
  return (
    <svg viewBox="0 0 300 200" className="block h-full w-full">
      <rect width="300" height="200" fill="#e6efe9" />
      <rect y="150" width="300" height="50" fill="#c9b79c" />
      <path
        d="M150 105 L112 56 M150 105 L150 40 M150 105 L190 60"
        stroke="#2f6f48"
        strokeWidth="3"
        fill="none"
      />
      <ellipse cx="135" cy="98" rx="14" ry="5" fill="#3f8a5a" transform="rotate(-30 135 98)" />
      <ellipse cx="166" cy="95" rx="14" ry="5" fill="#3f8a5a" transform="rotate(30 166 95)" />
      <circle cx="112" cy="56" r="18" fill="#ec5f86" />
      <circle cx="112" cy="56" r="6" fill="#f6c945" />
      <circle cx="150" cy="38" r="20" fill="#f6c945" />
      <circle cx="150" cy="38" r="7" fill="#e08a1e" />
      <circle cx="190" cy="60" r="16" fill="#f39ab3" />
      <circle cx="190" cy="60" r="5" fill="#f6c945" />
      <path d="M132 105 H168 L162 150 H138 Z" fill="#0b7a3e" />
    </svg>
  );
}

// Scena 1: kupac upiše dimenzije i odmah vidi cenu.
// 0,1–0,65 s širina se kuca, 0,65–1,2 s visina, od 1,25 s cena.
function SizesScene() {
  return (
    <div>
      <p className="font-heading text-xl font-bold">PVC folija, sjajna</p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p className="text-sm text-ink-muted">Širina</p>
          <p
            className="anim-field-active mt-1 flex justify-between rounded-sm border border-line px-3 py-2"
            style={delay(100)}
          >
            <span className="anim-type-digits tabular-nums" style={delay(150)}>
              150
            </span>
            <span className="text-ink-muted">cm</span>
          </p>
        </div>
        <div>
          <p className="text-sm text-ink-muted">Visina</p>
          <p
            className="anim-field-active mt-1 flex justify-between rounded-sm border border-line px-3 py-2"
            style={delay(650)}
          >
            <span className="anim-type-digits tabular-nums" style={delay(700)}>
              100
            </span>
            <span className="text-ink-muted">cm</span>
          </p>
        </div>
      </div>

      <div
        className="anim-fade-in mt-6 flex items-start justify-between gap-3 border-t border-line pt-4"
        style={delay(1250)}
      >
        <p className="text-sm text-ink-muted">Cena za 1,5 m²</p>
        <p className="text-right">
          <span className="block font-heading text-3xl font-bold">1.950 RSD</span>
          <span className="text-xs text-ink-muted">probna cena</span>
        </p>
      </div>
    </div>
  );
}

// Scena 2: fajl se otpremi i prođe automatsku proveru.
// 0,2–1 s otpremanje, od 1,1 s provere jedna po jedna, 1,75 s „spreman za štampu“.
function FileScene() {
  return (
    <div>
      <div className="anim-fade-in flex items-center gap-4" style={delay(0)}>
        {/* Sličica fajla: 84 × 56 px, odnos 3:2, isti kao 150 × 100 cm. */}
        <div className="h-14 w-21 shrink-0 overflow-hidden ring-1 ring-line">
          <ShopWindowPicture />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">izlog-cvecara.png</p>
          <div className="mt-2 h-1.5 bg-surface">
            <div className="anim-fill h-full bg-brand" style={delay(200)} />
          </div>
          {/* Dva natpisa na istom mestu (ista ćelija grida): jedan nestane, drugi se pojavi. */}
          <p className="mt-1 grid text-xs text-ink-muted">
            <span className="anim-fade-out col-start-1 row-start-1" style={delay(1000)}>
              Otpremanje…
            </span>
            <span className="anim-fade-in col-start-1 row-start-1" style={delay(1000)}>
              Otpremljeno
            </span>
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-2 text-sm">
        <li className="anim-fade-in" style={delay(1100)}>
          <span className="text-brand">✓</span> Vrsta fajla: PNG
        </li>
        <li className="anim-fade-in" style={delay(1300)}>
          <span className="text-brand">✓</span> Dimenzije odgovaraju 150 × 100 cm
        </li>
        <li className="anim-fade-in" style={delay(1500)}>
          <span className="text-brand">✓</span> Oštrina je dovoljna za štampu
        </li>
      </ul>

      <p className="anim-fade-in mt-4 font-semibold text-brand" style={delay(1750)}>
        Fajl je spreman za štampu.
      </p>
    </div>
  );
}

// Scena 3: proizvod ide u korpu.
// 0,6 s pritisak na dugme, 0,85 s korpa sa 0 na 1 i potvrda.
function CartScene() {
  return (
    <div>
      {/* Deo headera sajta: korpa sa brojem stavki. Dva natpisa na istom mestu. */}
      <p className="grid justify-end text-sm font-semibold">
        <span className="anim-fade-out col-start-1 row-start-1" style={delay(850)}>
          Korpa (0)
        </span>
        <span className="anim-fade-in col-start-1 row-start-1" style={delay(850)}>
          Korpa (1)
        </span>
      </p>

      <div className="mt-3 rounded-sm border border-line p-4">
        <p className="font-heading text-lg font-bold">PVC folija, sjajna</p>
        <p className="mt-1 text-sm text-ink-muted">150 × 100 cm · izlog-cvecara.png</p>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="font-heading text-2xl font-bold">1.950 RSD</span>
          <span className="text-xs text-ink-muted">probna cena</span>
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span
          className="anim-press inline-block rounded-sm bg-brand px-5 py-3 font-semibold text-white"
          style={delay(600)}
        >
          Dodaj u korpu
        </span>
        <p className="anim-fade-in text-sm font-semibold text-brand" style={delay(850)}>
          ✓ Dodato u korpu
        </p>
      </div>
    </div>
  );
}

// Scena 4: kupac unese svoje podatke i poruči.
// 0,1–0,65 s ime, 0,65–1,2 s adresa, 1,2 s plaćanje, 1,45 s „Poruči“, 1,7 s potvrda.
function DetailsScene() {
  return (
    <div className="text-sm">
      <p className="text-ink-muted">Ime i prezime</p>
      <p
        className="anim-field-active mt-1 rounded-sm border border-line px-3 py-2"
        style={delay(100)}
      >
        <span className="anim-type-text" style={delay(150)}>
          Marko Marković
        </span>
      </p>

      <p className="mt-3 text-ink-muted">Adresa</p>
      <p
        className="anim-field-active mt-1 rounded-sm border border-line px-3 py-2"
        style={delay(650)}
      >
        <span className="anim-type-text" style={delay(700)}>
          Kneza Miloša 10, Jagodina
        </span>
      </p>

      <p className="anim-fade-in mt-3" style={delay(1200)}>
        <span className="text-ink-muted">Plaćanje:</span> pouzećem
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span
          className="anim-press inline-block rounded-sm bg-brand px-5 py-3 text-base font-semibold text-white"
          style={delay(1450)}
        >
          Poruči
        </span>
        <p className="anim-fade-in font-semibold text-brand" style={delay(1700)}>
          Porudžbina je poslata.
        </p>
      </div>
    </div>
  );
}
