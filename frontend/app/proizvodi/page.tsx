import { Suspense } from "react";
import ProductSearch from "@/components/ProductSearch";

// Adresa ove stranice je /proizvodi (folder app/proizvodi + fajl page.tsx).
// Podatke ne učitava ona, nego ProductGrid (preko ProductSearch), u browseru.
export default function ProizvodiPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-heading text-[32px] leading-[36px] font-bold md:text-[40px] md:leading-[44px]">
        Proizvodi
      </h1>
      <div className="mt-8">
        {/* Suspense je potreban jer ProductSearch čita adresu (useSearchParams).
            Pri build-u adresa još ne postoji, pa se ovo popunjava tek u browseru. */}
        <Suspense>
          <ProductSearch />
        </Suspense>
      </div>
    </section>
  );
}
