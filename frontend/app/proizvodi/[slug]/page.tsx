import type { Metadata } from "next";
import PriceCalculator from "@/components/PriceCalculator";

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
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-heading text-[32px] leading-[36px] font-bold md:text-[40px] md:leading-[44px]">
        {proizvod.naziv}
      </h1>
      <p className="mt-2 text-ink-muted">{proizvod.kratakOpis}</p>
      {/* Cena se ne ugrađuje pri build-u: PriceCalculator je računa na serveru u browseru. */}
      <div className="mt-8">
        <PriceCalculator slug={proizvod.slug} />
      </div>
      <p className="mt-8 max-w-prose">{proizvod.opis}</p>
    </section>
  );
}
