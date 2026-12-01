// Plakat A3: visi na jednoj čiodi; na hover se zaljulja (samples.css).
export default function PosterSample() {
  return (
    <div className="poster">
      <div className="poster-paper">
        <span className="poster-sun" />
        <span className="poster-title">KONCERT</span>
        <span className="poster-date">subota, 20 h</span>
        <span className="poster-line" />
      </div>
      <span className="poster-pin" />
    </div>
  );
}
