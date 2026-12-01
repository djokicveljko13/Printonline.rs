import Link from "next/link";

// Linkovi vode na pretragu u katalogu (/proizvodi?pretraga=reč), a reč se traži u nazivu i opisu.
// Nazivi su radni (nisu konačni). Kad stignu stranice proizvoda, ovde idu pravi proizvodi.
const productLinks = [
  { href: "/proizvodi?pretraga=vizit", label: "Vizit karte" },
  { href: "/proizvodi?pretraga=flajer", label: "Flajeri" },
  { href: "/proizvodi?pretraga=plakat", label: "Plakati" },
  { href: "/proizvodi?pretraga=folija", label: "Folije" },
  { href: "/proizvodi?pretraga=cerada", label: "Cerade" },
  { href: "/proizvodi?pretraga=platno", label: "Platna" },
  { href: "/proizvodi?pretraga=fototapeta", label: "Fototapete" },
  { href: "/proizvodi", label: "Svi proizvodi" },
];

const helpLinks = [
  { href: "/kako-poruciti", label: "Kako poručiti" },
  { href: "/priprema-fajla", label: "Priprema fajla" },
  { href: "/pomoc-pri-izboru", label: "Pomoć pri izboru" },
  { href: "/cesta-pitanja", label: "Česta pitanja" },
  { href: "/kontakt", label: "Kontakt" },
];

const shopLinks = [
  { href: "/uslovi-kupovine", label: "Uslovi kupovine" },
  { href: "/politika-privatnosti", label: "Politika privatnosti" },
];

export default function SiteFooter() {
  // Godina se računa pri build-u, jer je sajt statički.
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface">
      {/* CMYK traka: potpis štampe. */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-print-cyan" />
        <div className="flex-1 bg-print-magenta" />
        <div className="flex-1 bg-print-yellow" />
        <div className="flex-1 bg-ink" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h2 className="font-heading text-base font-semibold">Proizvodi</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-base font-semibold">Pomoć</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-base font-semibold">Kupovina</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-base font-semibold">Grafo dizajn</h2>
            <p className="mt-3 text-sm text-ink-muted">
              PrintOnline je deo štamparije Grafo dizajn iz Jagodine, osnovane 2008.
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://grafodizajn.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted hover:text-ink"
                >
                  grafodizajn.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/printonline.rs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted hover:text-ink"
                >
                  Instagram: printonline.rs
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Podaci o prodavcu: traži ih Zakon o elektronskoj trgovini. */}
        <div className="mt-12 border-t border-line pt-6 text-sm text-ink-muted">
          <address className="not-italic">
            <p>DARKO ĐOKIĆ PR, SAMOSTALNA ZANATSKA USLUŽNA RADNJA GRAFO-DIZAJN JAGODINA</p>
            <p>Narodnog fronta 40, 35000 Jagodina</p>
            <p>MB 61923306 · PIB 105812010</p>
            <p>
              <a href="mailto:office@printonline.rs" className="hover:text-ink">
                office@printonline.rs
              </a>
              {" · "}
              <a href="tel:+381641160971" className="hover:text-ink">
                064 116 0971
              </a>
            </p>
          </address>

          <div className="mt-6 flex flex-col gap-2 md:flex-row md:justify-between">
            <p>Plaćanje pouzećem,karticom ili fakturom</p>
            <p>© {year} PrintOnline</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
