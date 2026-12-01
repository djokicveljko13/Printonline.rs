// Roll up baner: na hover se baner uvuče u postolje (samples.css).
export default function RollUpSample() {
  return (
    <div className="rollup">
      <div className="rollup-frame">
        <div className="rollup-banner">
          <span className="rollup-bar" />
          <span className="rollup-top">
            <b>CVEĆARA</b>
            <i>cveće za svaku priliku</i>
          </span>
          <span className="rollup-picture" />
          <span className="rollup-bottom">
            <i />
            <i className="rollup-line-short" />
          </span>
        </div>
      </div>
      <span className="rollup-case" />
      <span className="rollup-feet" />
    </div>
  );
}
