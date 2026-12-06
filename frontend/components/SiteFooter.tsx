import Link from "next/link";
import type { NavProizvod } from "@/app/layout";

const helpLinks = [
  { href: "/kako-poruciti", label: "Kako poručiti" },
  { href: "/priprema-fajla", label: "Priprema fajla za štampu" },
  { href: "/pomoc-pri-izboru", label: "Pomoć pri izboru" },
  { href: "/cesta-pitanja", label: "Česta pitanja" },
  { href: "/kontakt", label: "Kontakt" },
];

const shopLinks = [
  { href: "/porudzbina/status", label: "Status porudžbine" },
  { href: "/uslovi-kupovine#placanje", label: "Načini plaćanja" },
  { href: "/uslovi-kupovine#dostava", label: "Dostava i preuzimanje" },
  { href: "/uslovi-kupovine", label: "Uslovi kupovine" },
  { href: "/politika-privatnosti", label: "Politika privatnosti" },
];

type SiteFooterProps = {
  proizvodi: NavProizvod[];
};

export default function SiteFooter({ proizvodi }: SiteFooterProps) {
  // Godina se računa pri build-u, jer je sajt statički.
  const year = new Date().getFullYear();

  // Isti spisak kao red sa proizvodima u zaglavlju: prvo "Svi proizvodi",
  // pa svi aktivni proizvodi iz API-ja, a na kraju "Dizajner", podeljeno u 2 kolone.
  const productLinks = [
    { href: "/proizvodi", label: "Svi proizvodi", istaknuto: true },
    ...proizvodi.map((proizvod) => ({
      href: `/proizvodi/${proizvod.slug}`,
      label: proizvod.naziv,
      istaknuto: false,
    })),
    { href: "/dizajner", label: "Dizajner", istaknuto: false },
  ];

  const sredina = Math.ceil(productLinks.length / 2);
  const prvaKolona = productLinks.slice(0, sredina);
  const drugaKolona = productLinks.slice(sredina);

  return (
    <footer className="ink-surface text-white">
      {/* CMYK traka: potpis štamparije. */}
      <div className="grid h-1.5 grid-cols-4">
        <div className="bg-print-cyan" />
        <div className="bg-print-magenta" />
        <div className="bg-print-yellow" />
        <div className="bg-ink" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-8 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Proizvodi zauzimaju 2 kolone na desktopu (dve potkolone linkova). */}
          <div className="sm:col-span-2">
            <h2 className="font-heading text-lg leading-6 font-semibold text-white">Proizvodi</h2>
            <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1.5 text-[15px] leading-6">
              <ul className="space-y-1.5">
                {prvaKolona.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={
                        link.istaknuto
                          ? "font-semibold text-white hover:text-brand-light"
                          : "text-on-dark-muted hover:text-white"
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1.5">
                {drugaKolona.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-on-dark-muted hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-lg leading-6 font-semibold text-white">Pomoć</h2>
            <ul className="mt-3 space-y-1.5 text-[15px] leading-6">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-on-dark-muted hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-lg leading-6 font-semibold text-white">Kupovina</h2>
            <ul className="mt-3 space-y-1.5 text-[15px] leading-6">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-on-dark-muted hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-lg leading-6 font-semibold text-white">
              Grafo dizajn
            </h2>
            <div className="mt-3 space-y-1.5 text-[15px] leading-6 text-on-dark-muted">
              <p>Narodnog fronta 40, 35000 Jagodina</p>
              <p>Štamparija od 2008.</p>
              <p>
                <a
                  href="https://grafodizajn.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-light hover:underline"
                >
                  grafodizajn.com
                </a>
              </p>
              <p>
                <a
                  href="https://www.instagram.com/printonline.rs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-dark-muted hover:text-white"
                >
                  Instagram: printonline.rs
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Donji deo: napomene o PDV-u i plaćanju + podaci o prodavcu po Zakonu o elektronskoj trgovini. */}
        <div className="mt-10 border-t border-dark-line pt-6 text-[13px] leading-5 text-on-dark-subtle">
          <div className="flex flex-col gap-2 md:flex-row md:justify-between">
            <p>Cene su bez PDV-a: prodavac nije u sistemu PDV-a. Dostava nije uključena u cenu.</p>
            <p>Plaćanje pouzećem, predračunom za firme, a uskoro i karticom.</p>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-dark-line/60 pt-4 md:flex-row md:items-end md:justify-between">
            <address className="not-italic">
              <p>
                DARKO ĐOKIĆ PR, SAMOSTALNA ZANATSKA USLUŽNA RADNJA GRAFO-DIZAJN JAGODINA · Narodnog
                fronta 40, 35000 Jagodina
              </p>
              <p>
                MB 61923306 · PIB 105812010 ·{" "}
                <a href="mailto:office@printonline.rs" className="hover:text-white">
                  office@printonline.rs
                </a>{" "}
                ·{" "}
                <a href="tel:+381641160971" className="hover:text-white">
                  064 116 0971
                </a>
              </p>
            </address>
            <p className="shrink-0">© {year} PrintOnline</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
