import type { Metadata } from "next";
import { IBM_Plex_Sans, Titillium_Web } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SiteIntro from "@/components/SiteIntro";
import "./globals.css";
// Uzorci materijala su u svom CSS fajlu, jer ih ima mnogo.
import "./samples.css";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sr"
      className={`${titilliumWeb.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Znak P na sekundu pri otvaranju sajta, pa nestane. */}
        <SiteIntro />
        <SiteHeader />
        {/* flex-1: main zauzme sav slobodan prostor, pa je futer uvek na dnu. */}
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
