import { useLayoutEffect, useRef, useState } from 'react';
import './evo-flight.css';

const clamp = n => Math.max(0, Math.min(1, n));
const ease = n => n * n * (3 - 2 * n);
const mix = (a, b, t) => a + (b - a) * t;

// Dock in the whitespace beside each section. Between docks Evo takes the
// outside edge so the face never lingers over reading or interaction areas.
export default function EvoFlight({ children }) {
  const ref = useRef(null);
  const [scene, setScene] = useState('hero');
  useLayoutEffect(() => {
    const sprite = ref.current;
    const page = sprite.closest('.campus');
    if (!page) return;
    const find = selector => page.querySelector(selector);
    const hero = find('.campus-hero');
    const orbit = find('.evo-orbit');
    const cover = find('.topic-cover');
    const docks = [
      ['insights', find('.insight')],
      ['catalogue', find('.catalogue-search')],
      ['demo', orbit],
      ['map', find('.topic-lab')],
      ['campus', find('.campus-host')],
      ['contact', find('#contact')],
      ['footer', find('.rg-foot-base')],
    ];
    let frame = 0;
    let lastScene;
    let gaze = 0;
    function look(event) {
      if (event.pointerType !== 'mouse') return;
      const target = event.target.closest('.catalogue-row, .campus-actions a, .evo-console button, .score-sheet button');
      gaze = target ? Math.sign(event.clientX - sprite.getBoundingClientRect().left) : 0;
      sprite.style.setProperty('--gaze', gaze);
    }
    function draw() {
      frame = 0;
      const w = page.clientWidth;
      const h = window.innerHeight;
      const small = w <= 850;
      const start = hero.getBoundingClientRect();
      const edge = small ? 24 : Math.min(70, w * .036);
      const shade = cover.getBoundingClientRect();
      const rest = w - edge * .57;
      const horizon = Math.min(h * .45, 400);
      const departure = ease(clamp(-start.top / (start.height * .76)));
      let size = mix(w <= 650 ? w * .17 : Math.min(w * .102, 156), edge, departure);
      let x = mix(w * (w <= 650 ? .48 : .826), rest, departure);
      let y = mix(w <= 650 ? start.height - w * .23 : start.height * .406, horizon, departure);
      let name = departure < .95 ? 'hero' : 'enroute';
      let lean = -10 + 24 * departure;
      let opacity = 1;
      for (const [id, node] of docks) {
        const box = node.getBoundingClientRect();
        let cx = Math.min(w - edge, box.right - (small ? 42 : 64));
        let cy = box.top + (small ? 39 : 46);
        let diameter = small ? 46 : 72;
        let weight;
        if (id === 'demo') {
          cx = box.left + box.width / 2;
          cy = box.top + box.height / 2;
          diameter = small ? Math.min(w * .21, 98) : Math.min(270, Math.max(210, w * .18));
          weight = ease(clamp((h - box.top - 16) / Math.min(h * .38, box.height + 45)));
          if (box.bottom < 0 || shade.top <= cy - diameter * .6) continue;
          const exit = clamp((cy + diameter * .85 - shade.top) / (diameter * 1.45));
          weight *= 1 - ease(clamp((exit - .45) / .2));
          opacity = 1 - ease(clamp(exit / .45)) + ease(clamp((exit - .65) / .35));
        } else if (id === 'catalogue') {
          cx = w <= 720 ? Math.min(w - 43, box.right + 52) : box.left - 65;
          cy = box.top + box.height / 2;
          diameter = w <= 720 ? 58 : 86;
          lean = mix(-14, 18, clamp(1 - cy / h));
          weight = ease(clamp((h * .74 - cy) / (h * .42))) * ease(clamp((cy - 42) / 80));
        } else if (id === 'footer') {
          cy = box.top - 24;
          cx = box.right - 38;
          diameter = 60;
          weight = ease(clamp((h - cy) / 100));
        } else {
          weight = ease(clamp(1 - Math.abs(cy - horizon) / (h * .44)));
          if (id === 'insights') weight *= departure;
        }
        if (!weight) continue;
        if (id !== 'demo' && id !== 'catalogue') {
          cx -= Math.sin(weight * Math.PI) * (small ? 4 : 24);
        }
        name = id;
        x = mix(x, cx, weight);
        y = mix(y, cy, weight);
        size = mix(size, diameter, weight);
        if (id === 'demo') lean = mix(lean, 0, weight);
      }
      if (lastScene !== name) {
        lastScene = name;
        setScene(name);
      }
      sprite.style.transform = `translate3d(${x}px,${y}px,0) rotate(${lean}deg) scale(${size / 240})`;
      sprite.style.opacity = opacity;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(page);
    docks.forEach(([, node]) => observer.observe(node));
    page.addEventListener('pointerover', look);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      page.removeEventListener('pointerover', look);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return (
    <div className="evo-flight" ref={ref} data-scene={scene} aria-hidden="true">
      <div className="evo-sprite">
        {children(scene)}
        <svg className="evo-accessories" viewBox="0 0 240 240" fill="none">
          <g className="evo-cap" stroke="#072f24" strokeWidth="4">
            <path fill="#175940" d="M50 10v38Q108 76 164 44V8Z" />
            <path fill="#0a352c" d="M4 11L108-25L213 7L111 39Z" />
            <path stroke="#f1ca69" strokeWidth="5" d="M110 7L33 20V64" />
            <path fill="#f1ca69" stroke="none" d="M32 57Q21 59 21 84L41 83Q41 60 32 57" />
          </g>
          <g className="evo-specs" stroke="#073b2b" strokeWidth="7">
            <circle cx="99" cy="109" r="28" /><circle cx="165" cy="109" r="28" /><path d="M127 109h10M71 109L39 93M193 109l17-10" />
          </g>
          <g className="evo-wings" stroke="#16784b" strokeWidth="5" fill="#e3f8e8">
            <path d="M33 91Q-40 43 -23 91Q-18 101 0 110Q-22 131 24 144Z" />
            <path d="M207 91Q280 43 263 91Q258 101 240 110Q262 131 216 144Z" />
          </g>
          <g className="evo-stars" fill="#d99b32">
            <path d="M16 14Q16 40 -8 40Q16 40 16 66Q16 40 40 40Q16 40 16 14" />
            <path d="M225 136Q225 157 206 157Q225 157 225 178Q225 157 244 157Q225 157 225 136" />
          </g>
        </svg>
      </div>
    </div>
  );
}
