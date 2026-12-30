import { useEffect, useState } from 'react';


function setValue(node, property, value) {
  if (node.style.getPropertyValue(property) !== value) node.style.setProperty(property, value);
}

export function useCampusParallax(root) {
  const [example, setExample] = useState(0);

  useEffect(() => {
    const page = root.current;
    const sections = [...page.querySelectorAll(
      '.campus-hero, .campus-proof, .exhibit, #contact, .rg-foot'
    )];
    const evo = page.querySelector('.evo-studio');
    const stage = evo.parentElement;
    const track = stage.querySelector('.evo-track');
    const count = Number(track.dataset.count);
    let frame = 0;
    let current = -1;

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const bounds = sections.map(section => section.getBoundingClientRect());
      const stageTop = stage.getBoundingClientRect().top;
      const travel = track.offsetHeight;
      bounds.forEach(({ top, height }, i) => {
        const section = sections[i];
        // Track the stationary wrapper while Evo is pinned. Tall panels
        // scroll to their bottom edge before the next section covers them.
        if (section === evo) {
          const pin = Math.min(58, viewport - height);
          const distance = pin - stageTop;
          if (!travel) {
            if (current !== null) {
              current = null;
              setExample(null);
              stage.style.setProperty('--cover', '0');
            }
            return;
          }
          const progress = Math.min(1, Math.max(0, distance / travel));
          const next = Math.min(count - 1, Math.floor(progress * count));
          if (next !== current) {
            current = next;
            setExample(next);
          }
          setValue(stage, '--progress', progress.toFixed(4));
          setValue(stage, '--pin', pin + 'px');
          setValue(stage, '--cover', Math.min(1, Math.max(0, (distance - travel) / viewport)).toFixed(4));
          top = stageTop + progress * travel;
        }
        const progress = section.id === 'top'
          ? -top / height
          : (viewport - 2 * top - height) / (viewport + height);
        const value = Math.min(1, Math.max(-1, progress)).toFixed(4);
        setValue(section, '--pass', value);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    sections.forEach(section => resize.observe(section));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resize.disconnect();
      cancelAnimationFrame(frame);
      sections.forEach(section => section.style.removeProperty('--pass'));
      stage.style.removeProperty('--pin');
      stage.style.removeProperty('--cover');
    };
  }, [root]);

  function jumpToExample(index) {
    const stage = root.current.querySelector('.evo-stage');
    const track = stage.querySelector('.evo-track');
    const pin = parseFloat(stage.style.getPropertyValue('--pin')) || 0;
    const offset = track.offsetHeight * (index + .5) / Number(track.dataset.count);
    // Moving between pinned examples changes the timeline, not the viewport.
    const target = window.scrollY + stage.getBoundingClientRect().top - pin + offset;
    window.scrollTo({ top: target, behavior: 'instant' });
  }

  return { example, jumpToExample };
}
