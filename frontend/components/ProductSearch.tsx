"use client";

import { useSearchParams } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";

// Čita reč iz adrese (/proizvodi?pretraga=folija) i predaje je ProductGrid-u.
// Samo ova komponenta koristi useSearchParams, pa samo nju treba umotati u Suspense (vidi page.tsx).
export default function ProductSearch() {
  const searchParams = useSearchParams();

  // Ako u adresi nema ?pretraga=..., get vraća null, pa uzimamo prazan tekst.
  const pretraga = searchParams.get("pretraga") ?? "";

  return <ProductGrid pretraga={pretraga} />;
}
    