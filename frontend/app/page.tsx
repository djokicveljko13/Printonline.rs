import Link from "next/link";
import FoilRevealHeading from "@/components/FoilRevealHeading";
import HeroAbout from "@/components/HeroAbout";
import HeroCalculator from "@/components/HeroCalculator";
import OrderProcessShowcase from "@/components/OrderProcessShowcase";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <div className="bg-paper text-ink">
      {/* 1. Prvi ekran: tamna zaobljena kartica, naslov i tekst levo, brzi kalkulator desno */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-8">
        <div className="ink-surface flex flex-col items-center justify-between gap-10 rounded-2xl p-6 sm:p-10 lg:flex-row lg:gap-12 lg:p-14">
          <div className="flex w-full flex-1 flex-col gap-6">
            <h1 className="font-heading text-[36px] leading-[1.07] font-bold tracking-tight text-white md:text-[52px] xl:text-[60px]">
              Štampa po meri je moguća i na <span className="text-brand-light">klik.</span>
            </h1>

            <HeroAbout />

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <a
                href="#proizvodi"
                className="rounded-xl bg-brand px-6 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Pogledaj sve proizvode
              </a>
              <Link
                href="/kako-poruciti"
                className="rounded-xl border border-ink-muted px-6 py-3.5 text-center text-base font-semibold text-white transition-colors hover:border-brand-light"
              >
                Kako poručiti
              </Link>
            </div>
          </div>

          <div className="flex w-full justify-center lg:w-auto lg:shrink-0">
            <HeroCalculator />
          </div>
        </div>
      </section>

      {/* 2. Jednostavno online poručivanje: interaktivni prikaz koraka */}
      <OrderProcessShowcase />

      {/* 3. Na čemu štampamo: naslov ispod zelene folije + prvih 8 proizvoda iz API-ja */}
      <section id="proizvodi" className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <FoilRevealHeading />
        <div className="mt-2">
          <ProductGrid limit={8} />
        </div>
      </section>

      {/* 4. Ko stoji iza */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-20 sm:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-2xl bg-[#2A2A27] lg:col-span-7">
            <div className="flex aspect-[3/2] items-end p-5">
              <span className="rounded-md bg-white/90 px-3 py-1.5 text-[13px] leading-[18px] text-ink">
                Fotografija: rolna izlazi iz mašine za veliki format (snima tata)
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <h2 className="font-heading text-[32px] leading-[1.1] font-bold text-ink md:text-[40px]">
              Ko stoji iza
            </h2>
            <p className="text-lg leading-7 text-ink">
              Iza PrintOnline-a stoji štamparija Grafo dizajn iz Jagodine, osnovana 2008.
            </p>
            <p className="text-base leading-6 text-ink-muted">
              Narodnog fronta 40, Jagodina. Porudžbinu možete i lično da preuzmete.
            </p>
            <a
              href="https://grafodizajn.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-tray"
            >
              Posetite grafodizajn.com
            </a>
          </div>
        </div>
      </section>

      {/* 5. Fajl ili dizajner: dve kartice sa pravim, poravnatim dugmadima */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-8 sm:p-10">
            <h2 className="font-heading text-[28px] leading-8 font-bold text-ink">
              Imate gotov fajl?
            </h2>
            <p className="max-w-[460px] text-base leading-7 text-ink-soft sm:text-[17px]">
              Pogledajte koju meru, rezoluciju i napust tražimo. Fajl proveravamo čim ga pošaljete,
              pa odmah znate da li je spreman za štampu.
            </p>
            <Link
              href="/priprema-fajla"
              className="mt-auto pt-2 inline-flex items-center justify-center rounded-xl bg-ink px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-ink/85"
            >
              Priprema fajla za štampu
            </Link>
          </div>

          <div className="ink-surface flex flex-col items-start gap-4 rounded-2xl p-8 text-white sm:p-10">
            <h2 className="font-heading text-[28px] leading-8 font-bold text-white">
              Nemate dizajn?
            </h2>
            <p className="max-w-[460px] text-base leading-7 text-on-dark-muted sm:text-[17px]">
              Napravite ga u dizajneru na sajtu. Platno je već podešeno na tačnu meru proizvoda, sa
              napustom i sigurnom zonom.
            </p>
            <Link
              href="/dizajner"
              className="mt-auto pt-2 inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Otvori online dizajner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
