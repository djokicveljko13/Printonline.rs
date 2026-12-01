import HeroAbout from "@/components/HeroAbout";
import OrderAnimation from "@/components/OrderAnimation";
import ProductGrid from "@/components/ProductGrid";

// Početna. Sekcije dodajemo korak po korak, po planu početne.
// Prelaz sa prvog ekrana na proizvode je običan skrol, bez posebnih efekata;
// ivica između njih je blaga dijagonala (hero-screen u globals.css).
// Tamna podloga prvog ekrana (boja, zrno i svetlo) je takođe u globals.css, u klasi hero-screen.
export default function Home() {
  return (
    <>
      {/* Prvi ekran: visok koliko mu treba sadržaj, da se ispod odmah vide proizvodi. */}
      <section className="hero-screen">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-14 pb-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="max-w-3xl font-heading text-[32px] leading-[36px] font-bold tracking-tight md:text-5xl md:leading-[52px] xl:text-[60px] xl:leading-[64px]">
              Štampa po meri je moguća i na <span className="text-brand-light">klik.</span>
            </h1>
            <HeroAbout />
          </div>

          <OrderAnimation />
        </div>
      </section>

      {/* Svi proizvodi kao uzorci materijala, na podlozi od papira (paper-surface u samples.css).
          id ostaje "proizvodi", jer na njega vodi link "Proizvodi" iz headera. */}
      <section id="proizvodi" className="paper-surface">
        <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-24 md:pt-14">
          <h2 className="font-heading text-[28px] leading-8 font-bold md:text-[40px] md:leading-[44px]">
            Na čemu štampamo
          </h2>
          <div className="mt-8 md:mt-10">
            <ProductGrid />
          </div>
        </div>
      </section>
    </>
  );
}
