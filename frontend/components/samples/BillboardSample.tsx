// Bilbord na bluebacku: plakat iz više delova. Odlepljen ugao pokazuje plavu
// poleđinu, a na hover se odlepi više (samples.css).
export default function BillboardSample() {
  return (
    <div className="billboard">
      <div className="billboard-board">
        <div className="billboard-poster">
          <span className="billboard-text">
            <b>LETO</b>
            <span>na moru</span>
          </span>
          <span className="billboard-sun" />
          {/* Spojevi između delova plakata */}
          <span className="billboard-seam" style={{ left: "25%" }} />
          <span className="billboard-seam" style={{ left: "50%" }} />
          <span className="billboard-seam" style={{ left: "75%" }} />
          <span className="billboard-corner" />
        </div>
      </div>
      <div className="billboard-legs">
        <span />
        <span />
      </div>
    </div>
  );
}
