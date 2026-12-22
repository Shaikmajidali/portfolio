// Designed placeholders (not screenshots). Set `image` in profile.js to show a real screenshot.
// Colours come from the theme classes (.a-*) in components.css.
const box = (x, y, w, h, cls = 'a-line', r = 5) => <rect x={x} y={y} width={w} height={h} rx={r} className={cls} />;
const label = (x, y, text, anchor = 'start') => <text x={x} y={y} textAnchor={anchor} className="a-text">{text}</text>;

const art = {
  lms: (
    <>
      {box(36, 52, 78, 162, 'a-soft')}
      {label(46, 71, 'CodeCampus')}
      {[86, 106, 126, 146].map((y, i) => <g key={y}>{box(46, y, 58, 8, i ? 'a-line' : 'a-accent', 4)}</g>)}
      {label(126, 68, 'Student dashboard')}
      {[126, 206, 286].map((x) => <g key={x}>{box(x, 80, 72, 50, 'a-panel')}{box(x + 10, 92, 34, 6)}{box(x + 10, 108, 50, 11, 'a-accent', 3)}</g>)}
      {box(126, 142, 232, 72, 'a-panel')}
      {[154, 172, 190].map((y) => <g key={y}>{box(138, y, 110, 7)}{box(306, y, 40, 7, 'a-accent', 3)}</g>)}
    </>
  ),
  college: (
    <>
      {box(36, 52, 328, 30, 'a-soft')}
      {label(48, 71, 'College Application')}
      {[256, 290, 324].map((x) => <g key={x}>{box(x, 63, 26, 8)}</g>)}
      {box(36, 92, 150, 122, 'a-panel')}
      {box(52, 108, 118, 56, 'a-soft')}
      {box(52, 176, 98, 8)}{box(52, 192, 66, 7)}
      {[92, 124, 156].map((y) => <g key={y}>{box(198, y, 166, 24, 'a-panel')}{box(208, y + 9, 80, 6)}</g>)}
      {box(198, 188, 166, 26, 'a-accent')}
    </>
  ),
  shop: (
    <>
      {label(40, 68, 'Order operations')}
      {[['Order', 40], ['Core Java', 156], ['Oracle DB', 272]].map(([t, x]) => (
        <g key={t}>{box(x, 84, 88, 44, 'a-soft', 8)}{label(x + 44, 110, t, 'middle')}</g>
      ))}
      {box(134, 105, 16, 2, 'a-accent', 1)}{box(250, 105, 16, 2, 'a-accent', 1)}
      {box(40, 142, 320, 70, 'a-panel')}
      {[156, 174, 192].map((y, i) => <g key={y}>{box(54, y, 36, 7, 'a-accent', 3)}{box(104, y, [150, 120, 170][i], 7)}{box(310, y, 36, 7)}</g>)}
    </>
  ),
  food: (
    <>
      {box(36, 52, 328, 76, 'a-soft')}
      {label(200, 84, 'Taste of Hyderabad', 'middle')}
      {box(130, 96, 140, 7)}{box(170, 110, 60, 10, 'a-accent')}
      {[36, 148, 260].map((x) => <g key={x}>{box(x, 138, 104, 76, 'a-panel')}{box(x + 8, 146, 88, 34, 'a-soft')}{box(x + 8, 188, 66, 6)}{box(x + 8, 200, 44, 6)}</g>)}
    </>
  ),
};

export default function ProjectArt({ project }) {
  if (project.image) return <img className="art" src={project.image} alt={`${project.name} screenshot`} />;
  return (
    <svg className="art" viewBox="0 0 400 250" role="img" aria-label={`Illustration for ${project.name}`}>
      <rect width="400" height="250" className="a-bg" />
      {box(24, 24, 352, 202, 'a-panel', 10)}
      {[40, 52, 64].map((x) => <circle key={x} cx={x} cy="38" r="3.5" className="a-line" />)}
      {art[project.art]}
    </svg>
  );
}
