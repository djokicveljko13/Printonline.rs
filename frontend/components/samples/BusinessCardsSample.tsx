// Vizit karte: mali špil, gornja karta se podigne na hover (samples.css).
export default function BusinessCardsSample() {
  return (
    <div className="business-cards">
      <span className="business-card business-card-back" />
      <span className="business-card business-card-middle" />
      <span className="business-card business-card-top">
        <span className="business-card-logo" />
        <span className="business-card-name">Marko Marković</span>
        <span className="business-card-line" />
        <span className="business-card-line business-card-line-short" />
      </span>
    </div>
  );
}
