const words = ['Full Stack Development', 'Java', 'Web Applications', 'Backend Logic', 'Oracle Database', 'Problem Solving'];

export default function Ribbon() {
  return (
    <div className="ribbon tone-lavender" aria-hidden="true">
      <div className="ribbon-track">
          {[0, 1].map((copy) => <ul key={copy}>{words.map((w) => <li key={w}>{w}</li>)}</ul>)}
      </div>
    </div>
  );
}
