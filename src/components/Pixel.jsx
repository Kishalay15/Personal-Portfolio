// Decorative: give the surrounding link or text the accessible name.
const Pixel = ({ art, className }) => (
  <svg viewBox={art.viewBox} shapeRendering="crispEdges" aria-hidden="true" className={className}>
    {art.paths.map(([color, d], i) => <path key={i} fill={`var(--${color})`} d={d} />)}
  </svg>
);

export default Pixel;
