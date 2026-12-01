// Slikarsko platno: na hover se okrene i pokaže bok, gde se slika nastavlja preko rama (samples.css).
export default function CanvasSample() {
  return (
    <div className="canvas-scene">
      <div className="canvas-frame">
        <span className="canvas-face" />
        <span className="canvas-side" />
      </div>
    </div>
  );
}
