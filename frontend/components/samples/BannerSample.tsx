// Cerada: tkanje, ojačan rub i ringle vezane za ogradu; na hover je njiše vetar (samples.css).
export default function BannerSample() {
  return (
    <>
      <span className="banner-post banner-post-left" />
      <span className="banner-post banner-post-right" />
      <span className="banner-pipe banner-pipe-top" />
      <span className="banner-pipe banner-pipe-bottom" />
      <div className="banner-sheet">
        <span className="banner-title">PRODAJA</span>
        <span className="banner-subtitle">stanova u izgradnji</span>
        {/* Šest ringli: tri gore i tri dole. */}
        <span className="banner-eyelet" style={{ left: "2.2cqw", top: "0.9cqw" }} />
        <span className="banner-eyelet" style={{ left: "calc(50% - 2.1cqw)", top: "0.9cqw" }} />
        <span className="banner-eyelet" style={{ right: "2.2cqw", top: "0.9cqw" }} />
        <span className="banner-eyelet" style={{ left: "2.2cqw", bottom: "0.9cqw" }} />
        <span className="banner-eyelet" style={{ left: "calc(50% - 2.1cqw)", bottom: "0.9cqw" }} />
        <span className="banner-eyelet" style={{ right: "2.2cqw", bottom: "0.9cqw" }} />
        <span className="banner-wind" />
      </div>
    </>
  );
}
