import type { Metadata } from "next";
import Link from "next/link";
import MaterialSample from "@/components/MaterialSample";
import PriceCalculator from "@/components/PriceCalculator";
import ProductInfoTabs from "@/components/ProductInfoTabs";

// Build radi na računaru, ne u browseru, pa mu treba puna adresa API-ja.
// PRIVREMENO: lokalni API. Pri puštanju sajta ovde ide produkciona adresa.
const BUILD_API_URL = "http://localhost:5010";

// Cene namerno nisu u tipu: cena se nikad ne prikazuje iz build-a,
// nego je browser učitava iz API-ja.
type ProizvodDetalji = {
  slug: string;
  naziv: string;
  kratakOpis: string;
  opis: string;
  nacinObracuna: "PoKomadu" | "PoKvadratu";
};

// Učitava jedan proizvod iz API-ja. Koriste je i generateMetadata i stranica.
async function loadProduct(slug: string): Promise<ProizvodDetalji> {
  const response = await fetch(`${BUILD_API_URL}/api/proizvodi/${slug}`);

  // Ako API ne odgovori, build treba da padne, a ne da napravi praznu stranicu.
  if (!response.ok) {
    throw new Error(`Proizvod "${slug}" nije učitan.`);
  }

  return await response.json();
}

export const dynamicParams = false;

// Next pozove ovu funkciju pri build-u i za svaki vraćeni slug napravi jednu stranicu.
export async function generateStaticParams() {
  const response = await fetch(`${BUILD_API_URL}/api/proizvodi`);

  if (!response.ok) {
    throw new Error("Lista proizvoda nije učitana. Da li API radi?");
  }

  const proizvodi: { slug: string }[] = await response.json();

  // Od svakog proizvoda pravimo { slug: "vizit-karte" } (kao LINQ Select).
  return proizvodi.map((proizvod) => ({ slug: proizvod.slug }));
}

type ProizvodPageProps = {
  params: Promise<{ slug: string }>;
};

// Next pozove ovu funkciju pri build-u i rezultat upiše u <head> stranice:
// title je naslov u tabu i u Google rezultatu, description je tekst ispod njega.
export async function generateMetadata({ params }: ProizvodPageProps): Promise<Metadata> {
  const { slug } = await params;
  const proizvod = await loadProduct(slug);

  return {
    title: `${proizvod.naziv} | PrintOnline`,
    description: proizvod.kratakOpis,
  };
}

// Nema "use client": ovo je serverska komponenta. Kod static exporta radi samo
// za vreme build-a i od nje nastaje gotov HTML; njen kod ne stiže u browser.
export default async function ProizvodPage({ params }: ProizvodPageProps) {
  const { slug } = await params;
  const proizvod = await loadProduct(slug);

  return (
    <div className="bg-paper text-ink">
      <div className="mx-auto w-full max-w-7xl px-4 pt-6 pb-28 sm:px-8 lg:pb-20">
        {/* Putanja (breadcrumb) */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
          <Link href="/" className="hover:text-brand">
            Početna
          </Link>
          <span>/</span>
          <Link href="/proizvodi" className="hover:text-brand">
            Svi proizvodi
          </Link>
          <span>/</span>
          <span className="font-medium text-ink">{proizvod.naziv}</span>
        </nav>

        {/* Dve kolone: levo prikaz materijala i informacije, desno konfigurator koji prati skrol */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Leva kolona */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-tray">
              <MaterialSample slug={proizvod.slug} />
            </div>

            {/* Na desktopu informacije stoje ispod slike */}
            <div className="hidden lg:block">
              <ProductInfoTabs opis={proizvod.opis} nacinObracuna={proizvod.nacinObracuna} />
            </div>
          </div>

          {/* Desna kolona: naslov + kalkulator (sticky na desktopu) */}
          <div className="lg:sticky lg:top-6 lg:col-span-5">
            <h1 className="font-heading text-[32px] leading-[36px] font-bold text-ink md:text-[40px] md:leading-[44px]">
              {proizvod.naziv}
            </h1>
            <p className="mt-2 text-base leading-6 text-ink-muted">{proizvod.kratakOpis}</p>

            {/* Cena se ne ugrađuje pri build-u: PriceCalculator je uvek računa na .NET serveru. */}
            <div className="mt-6">
              <PriceCalculator slug={proizvod.slug} />
            </div>
          </div>

          {/* Na telefonu informacije idu ispod konfiguratora */}
          <div className="lg:hidden">
            <ProductInfoTabs opis={proizvod.opis} nacinObracuna={proizvod.nacinObracuna} />
          </div>
        </div>
      </div>
    </div>
  );
}
