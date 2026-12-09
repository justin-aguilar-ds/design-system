// The Library page's hero: three phone screens from the library's own
// components (site/library.html). The components set themselves up from
// their own scripts; this scales the screens to the stage and wires the tool screen's controls to its work.
(() => {
const stage = document.getElementById('showcase-stage');
if (!stage) return;
const boxes = [...stage.querySelectorAll('.screen-box')];
const W = 390, H = 844;

// Every screen at one scale: as tall as the stage allows, and on a wide
// screen narrow enough for the three to stand side by side.
const fit = () => {
  const cs = getComputedStyle(stage);
  const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
  const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  const phone = matchMedia('(max-width: 630px)').matches;
  const across = phone ? 1 : boxes.length;
  const row = stage.firstElementChild;
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  const room = stage.clientWidth - padX - (phone ? 2 * 48 : 0);   // a phone shows the next screen's edge
  const k = Math.min((stage.clientHeight - padY) / H, (room - gap * (across - 1)) / (W * across));
  row.style.setProperty('--sc-side', phone ? `${(stage.clientWidth - W * k) / 2}px` : '0px');
  boxes.forEach((b) => {
    b.style.width = `${W * k}px`;
    b.style.height = `${H * k}px`;
    b.firstElementChild.style.transform = `scale(${k})`;
  });
};


// The tool screen: its controls change its work.
const ripple = document.getElementById('sc-ripple');
const size = document.getElementById('sc-size');
const lines = document.getElementById('sc-lines');
const setText = () => { ripple.innerHTML = Array.from({ length: Math.max(1, Number(lines.value) || 1) }, () => 'Ripple').join('<br>'); };
size?.addEventListener('input', () => ripple.style.setProperty('--sc-size', `${size.value}px`));
document.getElementById('sc-face')?.addEventListener('segmented-change', (e) => ripple.classList.toggle('is-mono', e.detail.value === 'mono'));
lines?.addEventListener('change', setText);
lines?.closest('.stepper')?.addEventListener('click', () => requestAnimationFrame(setText));
document.getElementById('sc-italic')?.addEventListener('change', (e) => ripple.style.setProperty('--sc-style', e.target.checked ? 'italic' : 'normal'));
setText();

new ResizeObserver(fit).observe(stage);
fit();
})();
