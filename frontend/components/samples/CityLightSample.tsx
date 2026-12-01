// Poster papir, city light: poster u vitrini koja svetli, jače na hover (samples.css).
// Leži u tamnoj plitici (MaterialSample.tsx), da se svetlo vidi.
export default function CityLightSample() {
  return (
    <div className="citylight-box">
      <div className="citylight-poster">
        <span className="citylight-block">NOVO</span>
        <span className="citylight-line" />
        <span className="citylight-line citylight-line-short" />
      </div>
    </div>
  );
}
