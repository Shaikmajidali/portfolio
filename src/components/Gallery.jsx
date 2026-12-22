import { useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';

// Native scroll-snap slider with previous/next buttons, dots and arrow keys.
export default function Gallery({ slides, name }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const go = (i) => {
    const el = track.current;
    el.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, i)) * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => setIndex(Math.round(track.current.scrollLeft / track.current.clientWidth));
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
  };

  return (
    <div className="gallery" role="group" aria-roledescription="carousel" aria-label={`${name} images`}>
      <ul className="gallery-track" ref={track} onScroll={onScroll} onKeyDown={onKey} tabIndex={0}>
        {slides.map((s, i) => (
          <li key={s.src} aria-label={`Slide ${i + 1} of ${slides.length}`}>
            <figure>
              <img src={s.src} alt={s.caption} loading={i ? 'lazy' : 'eager'} />
              <figcaption>{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <button type="button" className="g-btn g-prev" aria-label="Previous slide" disabled={index === 0} onClick={() => go(index - 1)}><FaChevronLeft aria-hidden="true" /></button>
      <button type="button" className="g-btn g-next" aria-label="Next slide" disabled={index >= slides.length - 1} onClick={() => go(index + 1)}><FaChevronRight aria-hidden="true" /></button>
      <div className="g-dots" aria-hidden="true">
        {slides.map((s, i) => <button key={s.src} type="button" tabIndex={-1} className={i === index ? 'on' : ''} onClick={() => go(i)} />)}
      </div>
      <p className="g-count" aria-live="polite">{index + 1} / {slides.length}</p>
    </div>
  );
}
