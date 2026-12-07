// Solar Courtyard Aperture Driver (`src/motion/ablak.ts`).
// Multilingual-aware: reads data-sun-prefix on `[data-sun-angle]` for TR / EN / AR.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, setBackground } from '@/engine';
import { idle } from './idle';

const courtyardFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uScroll;
uniform float uSun;
uniform float uIsDark;
uniform vec2 uMouse;
uniform vec2 uResolution;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = vUv * vec2(aspect, 1.0);

  float t = uTime * 0.48;
  vec2 sunPos = vec2(
    (0.45 - uSun * 0.25) * aspect + (uMouse.x - 0.5) * 0.14 + sin(t * 0.7) * 0.22,
    0.66 - abs(uSun - 0.5) * 0.25 + (uMouse.y - 0.5) * 0.10 + cos(t * 0.58) * 0.14
  );

  float cA = fbm(p * 2.8 + vec2(t * 0.55, -t * 0.38));
  float cB = fbm(p * 4.8 - vec2(t * 0.45, t * 0.30) + cA * 1.2);
  float caustic = smoothstep(0.35, 0.76, cB);

  vec3 stoneBase = vec3(0.922, 0.916, 0.896);
  vec3 stoneBright = vec3(0.985, 0.976, 0.948);
  vec3 stoneShade = vec3(0.832, 0.825, 0.800);

  vec3 basaltBase = vec3(0.068, 0.068, 0.060);
  vec3 basaltSheen = vec3(0.180, 0.185, 0.168);

  float d = distance(p, sunPos);
  float sunGlow = smoothstep(1.1, 0.05, d);
  float apertureBeam = smoothstep(0.8, 0.05, abs((p.x - sunPos.x) * 0.55 + (p.y - sunPos.y) * 0.45));

  vec3 lightCol = mix(stoneShade, stoneBase, 0.52 + 0.48 * sunGlow);
  lightCol = mix(lightCol, stoneBright, clamp(sunGlow * 0.44 + caustic * 0.42 * apertureBeam, 0.0, 1.0));

  vec3 darkCol = mix(basaltBase, basaltSheen, clamp(sunGlow * 0.55 + caustic * 0.45, 0.0, 1.0));

  vec3 col = mix(lightCol, darkCol, uIsDark);
  col += (hash(vUv * uResolution + fract(uTime * 0.4)) - 0.5) * 0.012;

  gl_FragColor = vec4(col, 1.0);
}`;

const uniforms = {
  uSun: { value: 0 },
  uIsDark: { value: 0 },
};

let current = 0;
let pinnedDark = false;
let angleLabel: HTMLElement | null = null;
let sunLines: HTMLElement[] = [];

function apply(p: number, drift = 0) {
  const s = Math.max(0, Math.min(1, p + drift));
  uniforms.uSun.value = s;
  uniforms.uIsDark.value = pinnedDark ? 1 : 0;

  if (angleLabel) {
    const prefix = angleLabel.dataset.sunPrefix || 'GÜNEŞ';
    const deg = Math.round(68 - p * 46);
    const nextText = `${prefix} ${deg}°`;
    if (angleLabel.textContent !== nextText) angleLabel.textContent = nextText;
  }

  const degOffset = (s - 0.5) * 28;
  for (const el of sunLines) {
    el.style.transform = `rotate(${degOffset.toFixed(2)}deg)`;
  }
}

export function startAblak() {
  const bg = setBackground(courtyardFrag, uniforms);
  if (!bg) {
    document.documentElement.classList.add('no-gl-bg');
  }

  onScroll(({ progress }) => {
    current = progress;
    apply(current);
  });

  onPage(() => {
    const stateEl = document.querySelector<HTMLElement>('[data-polarity]');
    pinnedDark = stateEl?.dataset.polarity === 'basalt';
    document.documentElement.classList.toggle('is-basalt', pinnedDark);

    const basaltBand = document.querySelector<HTMLElement>('[data-basalt-band]');
    const footerEl = document.querySelector<HTMLElement>('footer.site-footer');
    const triggers: ScrollTrigger[] = [];

    const syncHeaderTheme = () => {
      if (pinnedDark) {
        document.documentElement.classList.add('header-basalt');
        return;
      }
      const inBand = basaltBand ? basaltBand.getBoundingClientRect().top <= 64 && basaltBand.getBoundingClientRect().bottom >= 64 : false;
      const inFooter = footerEl ? footerEl.getBoundingClientRect().top <= 64 : false;
      document.documentElement.classList.toggle('header-basalt', inBand || inFooter);
    };

    if (basaltBand) {
      triggers.push(
        ScrollTrigger.create({
          trigger: basaltBand,
          start: 'top 64px',
          end: 'bottom 64px',
          onToggle: syncHeaderTheme,
        }),
      );
    }
    if (footerEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: footerEl,
          start: 'top 64px',
          end: 'bottom top',
          onToggle: syncHeaderTheme,
        }),
      );
    }

    angleLabel = document.querySelector<HTMLElement>('[data-sun-angle]');
    sunLines = [...document.querySelectorAll<HTMLElement>('[data-sun-dial]')];

    current = 0;
    apply(0);
    syncHeaderTheme();

    const tick = () => {
      const drift = Math.sin(idle.t * 0.45) * 0.03 + idle.x * 0.06;
      apply(current, drift);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      triggers.forEach((t) => t.kill());
      document.documentElement.classList.remove('is-basalt', 'header-basalt');
      angleLabel = null;
      sunLines = [];
    };
  });
}
