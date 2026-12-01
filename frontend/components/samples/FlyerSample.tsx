// Flajeri: isti flajer u formatu A6, A5 ili A4. Isprekidane linije pokazuju
// veće formate, pa se odmah vidi koliki je koji. Na hover se flajer podigne (samples.css).

type FlyerSampleProps = {
  format: "A6" | "A5" | "A4";
};

export default function FlyerSample({ format }: FlyerSampleProps) {
  // Klasa za veličinu flajera i mera koja se ispisuje u uglu plitice.
  let sizeClass = "flyer-a4";
  let sizeText = "210 × 297 mm";

  if (format === "A6") {
    sizeClass = "flyer-a6";
    sizeText = "105 × 148 mm";
  } else if (format === "A5") {
    sizeClass = "flyer-a5";
    sizeText = "148 × 210 mm";
  }

  return (
    <>
      <div className="flyer">
        <span className={`flyer-under ${sizeClass}`} />
        <div className={`flyer-sheet ${sizeClass}`}>
          <span className="flyer-band">AKCIJA</span>
          <span className="flyer-discount">−20%</span>
          <span className="flyer-line" />
          <span className="flyer-line" />
          <span className="flyer-line flyer-line-short" />
          <span className="flyer-bottom" />
        </div>
        {/* Obrisi većih formata: A6 ih ima dva (A4 i A5), A5 jedan (A4), A4 nijedan. */}
        {format !== "A4" && (
          <span className="flyer-outline flyer-a4">
            <span>A4</span>
          </span>
        )}
        {format === "A6" && (
          <span className="flyer-outline flyer-a5">
            <span>A5</span>
          </span>
        )}
      </div>
      <span className="flyer-size">{sizeText}</span>
    </>
  );
}
