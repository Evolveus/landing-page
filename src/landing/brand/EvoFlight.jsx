import { useLayoutEffect, useRef, useState } from 'react';
import './evo-flight.css';

const clamp = n => Math.max(0, Math.min(1, n));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

// Cubic Hermite interpolation, with a shared tangent at each waypoint.
// Flatten local extrema so the route stays inside the measured page margins.
function sample(points, scroll) {
  const i = Math.max(0, points.findLastIndex(point => point.at <= scroll));
  const a = points[i];
  const b = points[i + 1];
  if (!b) return a;
  const span = b.at - a.at;
  const t = clamp((scroll - a.at) / span);
  function curve(key) {
    function slope(n) {
      const prev = points[n - 1], p = points[n], next = points[n + 1];
      if (!prev || !next) return 0;
      const before = (p[key] - prev[key]) / (p.at - prev.at);
      const after = (next[key] - p[key]) / (next.at - p.at);
      return before * after <= 0 ? 0 : 2 * before * after / (before + after);
    }
    return mix(a[key], b[key], ease(t)) +
      span * t * (1 - t) * ((1 - t) * slope(i) - t * slope(i + 1));
  }
  return { x: curve('x'), y: curve('y'), size: curve('size'), tilt: curve('tilt'),
    dock: curve('dock'), scene: t < .5 ? a.scene : b.scene };
}

function mapFlight(page) {
  const w = page.clientWidth;
  const h = window.innerHeight;
  const narrow = w <= 850;
  const phone = w <= 650;
  const get = selector => page.querySelector(selector);
  const top = selector => get(selector).getBoundingClientRect().top + window.scrollY;
  const hero = top('.campus-proof');
  const insights = top('.insight');
  const catalogue = top('.catalogue');
  const search = get('.catalogue-search').getBoundingClientRect();
  const list = top('.catalogue-index');
  const stage = top('.evo-stage');
  const track = get('.evo-track').offsetHeight;
  const pin = Math.min(58, h - get('.evo-studio').offsetHeight);
  const demo = stage - pin;
  const cover = top('.topic-cover');
  const host = top('.campus-host');
  const questions = top('.campus-questions');
  const contact = top('#contact');
  const foot = top('.rg-foot');
  const end = Math.max(0, page.offsetHeight - h);
  const gutter = get('.catalogue-layout').getBoundingClientRect().left;
  const side = Math.min(gutter * .49, w * .065);
  const tiny = Math.max(23, Math.min(side * 1.55, 68));
  const normal = narrow ? 46 : 85;
  const mid = Math.min(h * .46, 410);
  const points = [];

  // Each point pairs a document landmark with a height in the viewport.
  // Crossing a gap on a diagonal leaves the text above and below it clear.
  function point(at, x, y, size, tilt, scene = 'enroute', dock = 0) {
    if (at < 0 || at > end) return;
    points.push({ at, x, y, size, tilt, scene, dock });
  }
  function pass(worldY, x, altitude, size, tilt, scene) {
    const y = Math.max(88 + size / 2, altitude);
    point(worldY - y, x, y, size, tilt, scene);
  }
  point(0, w * (phone ? .48 : .826), phone ? hero - .23 * w : hero * .406,
    phone ? .17 * w : Math.min(.102 * w, 156), -8, 'hero');
  if (!phone) pass(hero * .72, w * .68, mid * .8, normal * 1.15, -16, 'hero');
  pass(hero - 42, w * .21, mid * .78, normal, -7, 'hero');
  pass(hero + 4, side, mid * .57, tiny, 4);
  pass(insights - 6, side, mid * 1.04, tiny, 8);
  pass(insights + 26, w * .42, mid * .78, normal * .86, 15, 'insights');
  if (narrow) {
    pass(insights + 69, w - side, mid * .37, tiny, 5, 'insights');
    pass(catalogue - 58, w - side, mid * 1.3, tiny, -6);
  } else {
    pass(insights + 126, w * .48, mid * .54, normal, 4, 'insights');
    pass(mix(insights, catalogue, .66), w * .482, mid * .96, 49, -6, 'insights');
    pass(catalogue - 55, w * .54, mid * 1.34, 62, 10);
  }
  const searchY = search.top + window.scrollY + search.height / 2;
  pass(searchY, w <= 720 ? Math.min(w - 40, search.right + 50) : search.left - 70,
    mid * 1.03, normal, 9, 'catalogue');
  pass(list - 14, narrow ? w - side : w * .505, mid * .61, narrow ? tiny : 48, -12, 'catalogue');
  if (narrow) {
    pass(stage - 68, w - side, mid * 1.22, tiny, 2);
    pass(stage, w * .76, mid * 1.04, normal, -9);
  } else {
    pass(stage - 85, w * .50, mid * 1.42, 45, -5, 'catalogue');
    pass(stage - 40, w * .21, mid * 1.1, normal, -15);
    pass(stage + 20, side, mid * .78, tiny, 2);
  }

  // The live orbit supplies the centre while the demo is pinned. The
  // outgoing curve follows the advancing seam of the next section.
  const orbitX = narrow ? w * .82 : w * .26;
  const orbitSize = narrow ? Math.min(w * .21, 98) : Math.min(270, Math.max(210, w * .18));
  const land = track ? demo : stage - 68;
  const release = land + track;
  point(land, orbitX, mid, orbitSize, 0, 'demo', 1);
  if (track) point(release, orbitX, mid, orbitSize, 0, 'demo', 1);
  if (narrow) {
    pass(cover - 84, w - side, mid * 1.17, tiny, 6);
    pass(cover + 32, w * .74, mid * .92, normal, -12, 'map');
  } else {
    pass(cover + 44, w * .42, mid * .96, normal, 14, 'map');
  }
  pass(cover + 56, w * (narrow ? .34 : .72), mid * .66, normal * .74, narrow ? -8 : 6, 'map');
  pass(cover + 96, narrow ? side : w - side, mid * .34, tiny, 1, 'map');
  pass(host - 68, narrow ? side : w - side, mid * 1.22, tiny, -8);
  pass(host, w * .53, mid * 1.03, normal, narrow ? 14 : -14, 'campus');
  pass(host + 43, w - side, mid * .62, tiny, 10, 'campus');
  pass(questions - 18, w - side, mid * .96, tiny, 0, 'campus');
  pass(contact - 55, w - side, mid * 1.38, tiny, -6);
  pass(contact + 8, w * .51, mid * .84, normal, -14, 'contact');
  pass(contact + 48, side, mid * .50, tiny, -3, 'contact');
  pass(foot - 62, side, mid * 1.29, tiny, 5);
  pass(foot + 4, w * .39, mid * 1.07, normal, 12, 'footer');
  if (narrow) pass(foot + 175, w * .78, mid * .84, normal, 5, 'footer');
  point(end, w - gutter - 42, top('.rg-foot-base') - end - 28, 56, -7, 'footer');

  points.sort((a, b) => a.at - b.at);
  return {
    points: points.filter((p, i) => !i || p.at - points[i - 1].at > 1),
    land, track, narrow, orbitSize,
  };
}

export default function EvoFlight({ children }) {
  const ref = useRef(null);
  const [scene, setScene] = useState('hero');

  useLayoutEffect(() => {
    const sprite = ref.current;
    const page = sprite.closest('.campus');
    const orbit = page.querySelector('.evo-orbit');
    const controls = [...page.querySelectorAll('.catalogue-index, .campus-questions, .evo-console, .ef-form, .catalogue-search')];
    let route;
    const readingAreas = [...controls, ...page.querySelectorAll('.hf-knowledge-graph, .score-sheet, .campus-actions, .rg-cta-contact a, .rg-foot-links')];
    let frame = 0;
    let lastTime = 0;
    let position = window.scrollY;
    let lastScene;
    let lastX;
    let lastY;
    let lastSize;
    let lastTilt;
    let bank = 0;

    function look(event) {
      if (event.pointerType !== 'mouse') return;
      const target = event.target.closest('.catalogue-row, .campus-actions a, .evo-console button, .score-sheet button');
      const gaze = target ? Math.sign(event.clientX - sprite.getBoundingClientRect().left) : 0;
      sprite.style.setProperty('--gaze', gaze);
    }
    function draw(time) {
      frame = 0;
      route ??= mapFlight(page);
      const { points, land, track, narrow, orbitSize } = route;
      const dt = Math.max(1, Math.min(34, time - lastTime));
      lastTime = time;
      const delta = window.scrollY - position;
      // Ease along the route. A fast wheel or touch gesture can skip
      // distant waypoints, but never bypass the visible speed limit.
      position = Math.abs(delta) < .2 ? window.scrollY :
        position + delta * (1 - Math.exp(-dt / 118));
      const pose = sample(points, position);
      let { x, y, size } = pose;
      if (pose.dock > 0) {
        const ring = orbit.getBoundingClientRect();
        const phase = track ? clamp((position - land) / track) * 2 * Math.PI : 0;
        x = mix(x, ring.left + ring.width / 2 + Math.sin(phase) * (narrow ? 5 : 26), pose.dock);
        y = mix(y, Math.max(104, ring.top + ring.height / 2) + Math.sin(phase * 2) * (narrow ? 3 : 12), pose.dock);
        size = mix(size, orbitSize, pose.dock);
      }
      // Account for the page moving underneath the eased progress. Keep
      // the crossings in the whitespace between sections on fast reversals.
      const lag = position - window.scrollY;
      y += Math.max(-48, Math.min(48, lag * .5)) * (1 - pose.dock);
      y = Math.max(74 + size * .5, Math.min(window.innerHeight - size * .5, y));
      // Tuck into the nearest free side of a control group, without
      // switching lanes in the middle of a form.
      for (const control of controls) {
        const box = control.getBoundingClientRect();
        const gap = Math.max(box.top - y, y - box.bottom, 0);
        const reach = size * .55 + 8;
        if (gap >= reach + 32 || x < box.left - reach || x > box.right + reach) continue;
        const left = x < (box.left + box.right) / 2;
        const room = left ? box.left : window.innerWidth - box.right;
        const t = ease(clamp((reach + 32 - gap) / 38));
        const fit = Math.min(size, room * .94);
        const safe = left ? box.left - fit * .53 : box.right + fit * .53;
        x = mix(x, safe, t);
        size = mix(size, fit, t);
      }
      // Bound speed in CSS pixels per millisecond. Ease into the last
      // stretch instead of accelerating when scroll input gets ahead.
      let settling = false;
      let tilt = pose.tilt * .72;
      if (lastX != null) {
        const distance = Math.hypot(x - lastX, y - lastY);
        const cruise = Math.min(1.35, Math.max(.48, window.innerWidth / 1200));
        const follow = 1 - Math.exp(-dt / 105);
        if (distance > .35) {
          const fraction = Math.min(follow, cruise * dt / distance);
          x = mix(lastX, x, fraction);
          y = mix(lastY, y, fraction);
          settling = true;
        }
        if (Math.abs(size - lastSize) > .25 || Math.abs(tilt - lastTilt) > .1) {
          size = mix(lastSize, size, follow);
          tilt = mix(lastTilt, tilt, follow);
          settling = true;
        }
      }
      lastSize = size;
      lastTilt = tilt;
      // During a fling, let foreground controls occlude the flying sprite
      // until it catches up to its lane instead of snapping it sideways.
      let visibility = 1;
      for (const area of readingAreas) {
        const box = area.getBoundingClientRect();
        const gap = Math.max(box.left - x, x - box.right, box.top - y - 16, y - box.bottom - 16);
        visibility = Math.min(visibility, ease(clamp(gap / Math.max(10, size * .46))));
      }
      sprite.style.opacity = visibility;
      const speed = lastX == null ? 0 : (x - lastX) / dt;
      lastY = y;
      lastX = x;
      bank = mix(bank, Math.max(-5, Math.min(5, speed * 4)), 1 - Math.exp(-dt / 150));
      if (pose.scene !== lastScene) {
        lastScene = pose.scene;
        setScene(lastScene);
      }
      sprite.style.setProperty('--drift', (bank / 9).toFixed(2));
      sprite.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt + bank}deg) scale(${size / 240})`;
      if (settling || position !== window.scrollY || Math.abs(bank) > .08) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function measure() {
      route = null;
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    observer.observe(orbit);
    page.addEventListener('pointerover', look);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    draw(performance.now());
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      page.removeEventListener('pointerover', look);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, []);
  return (
    <div className="evo-flight" ref={ref} data-scene={scene} aria-hidden="true">
      <div className="evo-mask">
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
    </div>
  );
}
