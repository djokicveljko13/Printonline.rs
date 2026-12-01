import BannerSample from "@/components/samples/BannerSample";
import BillboardSample from "@/components/samples/BillboardSample";
import BusinessCardsSample from "@/components/samples/BusinessCardsSample";
import CanvasSample from "@/components/samples/CanvasSample";
import CityLightSample from "@/components/samples/CityLightSample";
import FlyerSample from "@/components/samples/FlyerSample";
import GlossyVinylSample from "@/components/samples/GlossyVinylSample";
import MatteVinylSample from "@/components/samples/MatteVinylSample";
import OneVisionSample from "@/components/samples/OneVisionSample";
import PosterSample from "@/components/samples/PosterSample";
import RollUpSample from "@/components/samples/RollUpSample";
import StickersSample from "@/components/samples/StickersSample";
import WallpaperSample from "@/components/samples/WallpaperSample";

// Uzorak materijala za karticu proizvoda: udubljenje ("plitica") u kome leži
// crtež proizvoda. Crtež se bira po slugu proizvoda iz baze.
// Proizvod koji još nema svoj crtež dobije praznu pliticu.
// Hover efekti rade kad je oko uzorka element sa klasom sample-card (samples.css).

type MaterialSampleProps = {
  slug: string;
};

// Bira crtež po slugu, kao switch u C#-u.
function SampleDrawing({ slug }: MaterialSampleProps) {
  switch (slug) {
    case "pvc-folija-sjaj":
      return <GlossyVinylSample />;
    case "pvc-folija-mat":
      return <MatteVinylSample />;
    case "perforirana-folija":
      return <OneVisionSample />;
    case "cerada":
      return <BannerSample />;
    case "slikarsko-platno":
      return <CanvasSample />;
    case "fototapeta":
      return <WallpaperSample />;
    case "poster-papir-city-light":
      return <CityLightSample />;
    case "bilbord-blueback":
      return <BillboardSample />;
    case "stikeri-pvc":
      return <StickersSample />;
    case "roll-up-baner":
      return <RollUpSample />;
    case "plakat-a3":
      return <PosterSample />;
    case "vizit-karte":
      return <BusinessCardsSample />;
    case "flajeri-a6":
      return <FlyerSample format="A6" />;
    case "flajeri-a5":
      return <FlyerSample format="A5" />;
    case "flajeri-a4":
      return <FlyerSample format="A4" />;
    default:
      return null;
  }
}

export default function MaterialSample({ slug }: MaterialSampleProps) {
  // City light svetli, pa leži u tamnoj plitici.
  let trayClass = "sample-tray";
  if (slug === "poster-papir-city-light") {
    trayClass = "sample-tray sample-tray-dark";
  }

  return (
    <div className={trayClass}>
      <SampleDrawing slug={slug} />
    </div>
  );
}
