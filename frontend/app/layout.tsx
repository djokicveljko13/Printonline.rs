import type { Metadata } from "next";
import { IBM_Plex_Sans, Titillium_Web } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";
// Uzorci materijala su u svom CSS fajlu, jer ih ima mnogo.
import "./samples.css";

// Build i serverske komponente rade van browsera, pa im treba puna adresa API-ja.
// PRIVREMENO: lokalni API. Pri puštanju sajta ovde ide produkciona adresa (kao u [slug]/page.tsx).
const BUILD_API_URL = "http://localhost:5010";

// Samo slug i naziv za navigaciju — cena se nikad ne ugrađuje pri build-u.
export type NavProizvod = {
  slug: string;
  naziv: string;
};

// Učitava aktivne proizvode iz API-ja po RedosledPrikaza za zaglavlje i futer.
// Ako API u razvoju trenutno ne radi, vraća praznu listu da stranica ne pukne.
async function loadNavProducts(): Promise<NavProizvod[]> {
  try {
    const response = await fetch(`${BUILD_API_URL}/api/proizvodi`);
    if (!response.ok) {
      return [];
    }

    const data: NavProizvod[] = await response.json();
    return data.map((proizvod) => ({
      slug: proizvod.slug,
      naziv: proizvod.naziv,
    }));
  } catch {
    return [];
  }
}

// Naslovi i cene: Titillium Web 700, podnaslovi 600.
const titilliumWeb = Titillium_Web({
  variable: "--font-titillium",
  subsets: ["latin", "latin-ext"], // latin-ext sadrži č, ć, š, ž, đ
  weight: ["600", "700"],
});

// Običan tekst.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "PrintOnline: štampa po meri",
  description:
    "Folije, cirade, platna, foto-tapete, vizitke i flajeri. Podesite proizvod, pošaljite fajl i pratite porudžbinu, sve na sajtu.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const proizvodi = await loadNavProducts();

  return (
    <html
      lang="sr"
      className={`${titilliumWeb.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader proizvodi={proizvodi} />
        {/* flex-1: main zauzme sav slobodan prostor, pa je futer uvek na dnu. */}
        <main className="flex-1">{children}</main>
        <SiteFooter proizvodi={proizvodi} />
      </body>
    </html>
  );
}
