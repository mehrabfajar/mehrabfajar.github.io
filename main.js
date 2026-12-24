// Contact form address
const FORM_ENDPOINT = 'https://formspree.io/f/mbgypblb';

// Improvement loop: each step lights up and the path takes one step towards the optimum
const loop = $('loop');
const nodes = [...loop.querySelectorAll('.node')];
const dots = [...$('dots').children];
const captions = [
  'Start with how the work really flows.',
  'Bring machines, people and data together.',
  'Find patterns and support better decisions.',
  'Improve with fewer resources and less waste.',
];
const path = $('path');
const STEP = 2600;
// Path length covered when each point is reached
const reach = (() => {
  const pts = [[176, 214], [232, 330], [262, 252], [286, 306], [297, 289]];
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b);
  let sum = 0;
  return [0, ...seg.map(s => (sum += s) / total * 100)];
})();
const ease = t => t * t * (3 - 2 * t);
let shown = -1;

function render(progress) {
  const step = Math.floor(progress) % 4;
  const t = ease(Math.min(1, (progress % 1) / 0.7));
  if (step !== shown) {
    shown = step;
    nodes.forEach((n, i) => n.classList.toggle('on', i === step));
    $('caption').textContent = captions[step];
  }
  const length = reach[step] + (reach[step + 1] - reach[step]) * t;
  path.style.strokeDashoffset = 100 - length;
  dots.forEach((d, i) => d.classList.toggle('on', i <= step));
  loop.classList.toggle('done', step === 3 && t > 0.98);
  const turn = (step + t) / 4;
  $('arc').style.strokeDashoffset = 100 - turn * 100;
  const a = (turn - 0.375) * 2 * Math.PI;
  $('runner').setAttribute('cx', 280 + 196 * Math.cos(a));
  $('runner').setAttribute('cy', 280 + 196 * Math.sin(a));
}

let start = performance.now();
let held = null;
let visible = true;
function tick(now) {
  if (!visible || held !== null) return;
  render(((now - start) / STEP) % 4);
  requestAnimationFrame(tick);
}
function hold(step) {
  held = step;
  render(step + 0.8);
}
function release() {
  if (calm || held === null) return;
  start = performance.now() - (held + 0.8) * STEP;
  held = null;
  requestAnimationFrame(tick);
}
nodes.forEach((n, i) => {
  n.addEventListener('pointerenter', () => hold(i));
  n.addEventListener('focus', () => hold(i));
  n.addEventListener('click', () => hold(i));
});
loop.addEventListener('pointerleave', release);
loop.addEventListener('focusout', release);
if (calm) {
  render(3.99);
} else {
  new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting;
    if (visible && !was && held === null) requestAnimationFrame(tick);
  }).observe(loop);
  requestAnimationFrame(tick);
}

// Thesis scene: presence counts whenever the operator is there, activity only while they work on the machine
const scene = $('scene');
const operator = $('operator');
const LAP = 11000;
const between = (t, from, to) => ease(Math.min(1, Math.max(0, (t - from) / (to - from))));
const mix = (a, b, t) => a + (b - a) * t;
const bar = (y, from, to) => (to > from ? `M${from} ${y}H${to}` : '');
function drawScene(t) {
  const here = between(t, 0.08, 0.2) - between(t, 0.85, 0.96);
  const arm = between(t, 0.38, 0.45) - between(t, 0.68, 0.74);
  const working = t > 0.44 && t < 0.69;
  const x = 21 + 518 * t;
  const elbow = [mix(366, 338, arm), mix(154, 138, arm)];
  const hand = [mix(368, 286, arm), mix(186, 126, arm)];
  operator.setAttribute('transform', `translate(${mix(170, 0, here)} ${here > 0 && here < 1 ? -Math.abs(Math.sin(t * 160)) * 2.5 : 0})`);
  operator.style.opacity = Math.min(1, here * 2);
  for (const line of operator.querySelectorAll('[data-arm]')) line.setAttribute('d', `M384 122 ${elbow} ${hand}`);
  $('elbow').setAttribute('cx', elbow[0]);
  $('elbow').setAttribute('cy', elbow[1]);
  const left = mix(348, 272, arm);
  $('box').setAttribute('d', `M${left} 72V54h18M438 54h18v18M456 226v18h-18M${left + 18} 244h-18v-18`);
  $('tag').setAttribute('transform', `translate(${left} 26)`);
  $('state').textContent = working ? 'Working' : 'Present';
  scene.classList.toggle('working', working);
  $('runs').setAttribute('d', bar(287, 21 + 518 * 0.16, Math.min(x, 21 + 518 * 0.9)));
  $('acts').setAttribute('d', bar(335, 21 + 518 * 0.44, Math.min(x, 21 + 518 * 0.69)));
  $('now').setAttribute('d', `M${x} 279v16M${x} 327v16`);
}
if (!calm) {
  let seen = false;
  let begin = 0;
  const play = now => {
    if (!seen) return;
    drawScene(((now - begin) / LAP) % 1);
    requestAnimationFrame(play);
  };
  new IntersectionObserver(([e]) => {
    const was = seen;
    seen = e.isIntersecting;
    if (seen && !was) { begin = performance.now() - LAP * 0.07; requestAnimationFrame(play); }
  }, { threshold: 0.3 }).observe(scene);
}

// Contact form
const form = $('form');
const status = $('status');
if (FORM_ENDPOINT) form.action = FORM_ENDPOINT;
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!FORM_ENDPOINT) {
    status.textContent = 'This form is not connected yet. Please write to me on LinkedIn.';
    return;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const answer = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!answer.ok) throw new Error(answer.status);
    form.reset();
    status.textContent = 'Thank you, your message is on its way.';
  } catch {
    status.textContent = 'That didn’t send. Please try again, or write to me on LinkedIn.';
  }
  button.disabled = false;
});
