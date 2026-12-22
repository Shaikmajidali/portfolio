// Star positions come from a fixed sequence so the pre-rendered HTML and the browser agree.
const frac = (n) => n - Math.floor(n);

const constellations = [
  [[8, 96], [46, 62], [92, 74], [124, 30], [178, 16]],
  [[10, 30], [54, 18], [86, 62], [140, 54], [170, 100]],
];

export default function Cosmos({ stars = 28, seed = 1, lines = true }) {
  return (
    <div className="cosmos" aria-hidden="true">
      <span className="nebula nebula-a" />
      <span className="nebula nebula-b" />
      <span className="nebula nebula-c" />
      {Array.from({ length: stars }, (_, i) => {
        const n = i + seed * 37;
        const size = 1.5 + Math.round(frac(n * 0.7548) * 4) / 2;
        return (
          <span key={i} className="star" style={{
            left: `${(frac(n * 0.618034) * 100).toFixed(2)}%`,
            top: `${(frac(n * 0.414214) * 100).toFixed(2)}%`,
            width: `${size}px`, height: `${size}px`,
            animationDelay: `-${(frac(n * 0.3247) * 5).toFixed(2)}s`,
          }} />
        );
      })}
      {lines && constellations.map((points, i) => (
        <svg key={i} className={`constellation constellation-${i + 1}`} viewBox="0 0 190 120">
          <polyline points={points.join(' ')} fill="none" stroke="currentColor" strokeWidth=".8" opacity=".55" />
          {points.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill="currentColor" />)}
        </svg>
      ))}
    </div>
  );
}
