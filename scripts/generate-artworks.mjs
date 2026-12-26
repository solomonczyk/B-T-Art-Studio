/**
 * Генератор демонстрационных изображений для портфолио.
 *
 * Все работы в каталоге — векторные «фотографии» предметов, которые
 * рендерятся в WebP через sharp. Когда появятся настоящие снимки,
 * достаточно заменить файлы в public/works и размеры в src/data/works.ts.
 *
 * Запуск: npm run artworks
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs/promises";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "works");

/* ------------------------------------------------------------------ */
/*  Общие строительные блоки                                           */
/* ------------------------------------------------------------------ */

const svgDoc = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

function commonDefs({ seed = 1, roughScale = 10, roughFreq = 0.035 } = {}) {
  return `
    <filter id="rough" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="${roughFreq}" numOctaves="3" seed="${seed}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="${roughScale}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="roughFine" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="${seed + 11}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="roughStrata" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="4" seed="${seed + 23}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="paintEdge" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.02 0.055" numOctaves="4" seed="${seed + 31}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="24" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="blur2" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="blur4" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="blur8" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="blur14" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="blur24" x="-250%" y="-250%" width="600%" height="600%"><feGaussianBlur stdDeviation="24"/></filter>
    <filter id="blur40" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="40"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" seed="${seed}" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="grainFine" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="${seed + 3}" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  `;
}

const grain = (w, h, opacity = 0.3, fine = false) =>
  `<rect width="${w}" height="${h}" filter="url(#${fine ? "grainFine" : "grain"})" opacity="${opacity}" style="mix-blend-mode:overlay"/>`;

function vignette(w, h, strength = 0.5, id = "vig") {
  return `
    <radialGradient id="${id}" cx="50%" cy="46%" r="72%">
      <stop offset="0.45" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="${strength}"/>
    </radialGradient>
    <rect width="${w}" height="${h}" fill="url(#${id})"/>
  `;
}

const rng = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

/* ------------------------------------------------------------------ */
/*  01. «Тектоника» — люстра из слоистых рельефных элементов           */
/* ------------------------------------------------------------------ */

function tektonika() {
  const W = 1200;
  const H = 1350;

  // Каждый «лепесток» — вытянутая каменная пластина, растущая из центра.
  const wing = `
    <path d="M 18 -38
             C -70 -92 -196 -126 -372 -88
             C -406 -80 -436 -62 -458 -38
             C -408 -30 -358 -10 -304 20
             C -188 76 -64 66 22 34
             C 46 22 46 -24 18 -38 Z"/>
    <path d="M -26 -30 C -116 -72 -236 -98 -390 -64" fill="none" stroke="#ffe4b8" stroke-width="5" stroke-linecap="round" opacity=".42" filter="url(#blur2)"/>
    <path d="M -36 24 C -140 54 -252 54 -372 10" fill="none" stroke="#160f0a" stroke-width="9" stroke-linecap="round" opacity=".38" filter="url(#blur4)"/>
    <path d="M -72 -6 C -166 -40 -256 -52 -354 -38" fill="none" stroke="#1c130d" stroke-width="2.5" stroke-linecap="round" opacity=".34"/>
    <path d="M -98 22 C -176 38 -252 36 -322 14" fill="none" stroke="#fff0d4" stroke-width="2.2" stroke-linecap="round" opacity=".25"/>
  `;

  const orb = (cx, cy, r, stemX, stemY, glowO = 0.52) => `
    <line x1="${stemX}" y1="${stemY}" x2="${cx}" y2="${cy - r + 4}" stroke="#a8875e" stroke-width="2.4" opacity=".85"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="url(#glowWarm)" opacity="${glowO * 1.6}" filter="url(#blur14)"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#ffc77a" opacity="${glowO}" filter="url(#blur8)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#orbGrad)"/>
    <ellipse cx="${cx - r * 0.24}" cy="${cy - r * 0.26}" rx="${r * 0.34}" ry="${r * 0.26}" fill="#fff9ec" opacity=".65" filter="url(#blur2)"/>
  `;

  const body = `
  <defs>
    ${commonDefs({ seed: 11 })}
    <radialGradient id="bg" cx="54%" cy="46%" r="72%">
      <stop offset="0" stop-color="#3a2c20"/>
      <stop offset="0.42" stop-color="#201912"/>
      <stop offset="0.8" stop-color="#13100d"/>
      <stop offset="1" stop-color="#0c0a08"/>
    </radialGradient>
    <radialGradient id="bgHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffbb6e" stop-opacity=".3"/>
      <stop offset="0.5" stop-color="#d9863f" stop-opacity=".1"/>
      <stop offset="1" stop-color="#d9863f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowWarm" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd08d" stop-opacity=".95"/>
      <stop offset="0.45" stop-color="#ffae55" stop-opacity=".5"/>
      <stop offset="1" stop-color="#ff9f3f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orbGrad" cx="42%" cy="36%" r="68%">
      <stop offset="0" stop-color="#fffaf0"/>
      <stop offset="0.38" stop-color="#ffe0a8"/>
      <stop offset="0.82" stop-color="#e59a4a"/>
      <stop offset="1" stop-color="#9c5725"/>
    </radialGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4d3a26"/>
      <stop offset="0.38" stop-color="#d7b47e"/>
      <stop offset="0.62" stop-color="#9d7a4f"/>
      <stop offset="1" stop-color="#3d2d1d"/>
    </linearGradient>
    <linearGradient id="cable" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5f4a34"/>
      <stop offset="0.5" stop-color="#c7a577"/>
      <stop offset="1" stop-color="#4e3b28"/>
    </linearGradient>
    <!-- Градиенты лепестков: дальние — тёмные, передние — тёплые -->
    <linearGradient id="wingBackL" x1="1" y1="0" x2="0" y2="0.25">
      <stop offset="0" stop-color="#7a5b40"/>
      <stop offset="0.4" stop-color="#5b4230"/>
      <stop offset="0.82" stop-color="#3a2a1e"/>
      <stop offset="1" stop-color="#2b1f17"/>
    </linearGradient>
    <linearGradient id="wingBackR" x1="1" y1="0" x2="0" y2="0.25">
      <stop offset="0" stop-color="#6f533a"/>
      <stop offset="0.45" stop-color="#513a29"/>
      <stop offset="0.85" stop-color="#31241a"/>
      <stop offset="1" stop-color="#241a13"/>
    </linearGradient>
    <linearGradient id="wingMidL" x1="1" y1="0" x2="0" y2="0.2">
      <stop offset="0" stop-color="#b08a61"/>
      <stop offset="0.32" stop-color="#8f6d4e"/>
      <stop offset="0.7" stop-color="#6d5039"/>
      <stop offset="1" stop-color="#493425"/>
    </linearGradient>
    <linearGradient id="wingMidR" x1="1" y1="0" x2="0" y2="0.2">
      <stop offset="0" stop-color="#a17c56"/>
      <stop offset="0.35" stop-color="#836245"/>
      <stop offset="0.75" stop-color="#5f4633"/>
      <stop offset="1" stop-color="#3f2d20"/>
    </linearGradient>
    <linearGradient id="wingFrontL" x1="1" y1="0" x2="0" y2="0.2">
      <stop offset="0" stop-color="#f0d2a5"/>
      <stop offset="0.3" stop-color="#cba57a"/>
      <stop offset="0.68" stop-color="#9d7854"/>
      <stop offset="1" stop-color="#6b4d36"/>
    </linearGradient>
    <linearGradient id="wingFrontR" x1="1" y1="0" x2="0" y2="0.2">
      <stop offset="0" stop-color="#e5c497"/>
      <stop offset="0.32" stop-color="#bd9670"/>
      <stop offset="0.72" stop-color="#8d6a4b"/>
      <stop offset="1" stop-color="#5c4230"/>
    </linearGradient>
    <linearGradient id="wingLow" x1="1" y1="0" x2="0" y2="0.25">
      <stop offset="0" stop-color="#ffe0ae"/>
      <stop offset="0.28" stop-color="#d5ac7c"/>
      <stop offset="0.7" stop-color="#98714e"/>
      <stop offset="1" stop-color="#5f4632"/>
    </linearGradient>
    <radialGradient id="podGrad" cx="38%" cy="30%" r="78%">
      <stop offset="0" stop-color="#f6d8a9"/>
      <stop offset="0.35" stop-color="#c59a6c"/>
      <stop offset="0.72" stop-color="#7b583d"/>
      <stop offset="1" stop-color="#3d2a1d"/>
    </radialGradient>
    <linearGradient id="finial" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#533d2a"/>
      <stop offset="0.45" stop-color="#c09a69"/>
      <stop offset="1" stop-color="#493524"/>
    </linearGradient>
  </defs>

  <!-- Фон -->
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="600" cy="640" rx="560" ry="520" fill="url(#bgHalo)"/>
  <!-- Фактура стены: крупные мягкие пятна -->
  <g filter="url(#blur40)" opacity=".5">
    <ellipse cx="180" cy="260" rx="260" ry="360" fill="#3b2c20"/>
    <ellipse cx="1030" cy="1100" rx="300" ry="380" fill="#0b0907"/>
    <ellipse cx="930" cy="300" rx="220" ry="280" fill="#493524" opacity=".55"/>
  </g>

  <!-- Потолочный фланец и подвесы -->
  <rect x="556" y="30" width="88" height="30" rx="10" fill="url(#brass)"/>
  <rect x="572" y="56" width="56" height="10" rx="5" fill="#3b2b1c"/>
  <line x1="600" y1="64" x2="600" y2="490" stroke="url(#cable)" stroke-width="3.4"/>
  <line x1="600" y1="64" x2="382" y2="540" stroke="url(#cable)" stroke-width="2.2" opacity=".75"/>
  <line x1="600" y1="64" x2="820" y2="548" stroke="url(#cable)" stroke-width="2.2" opacity=".75"/>

  <!-- Задний план лепестков -->
  <g filter="url(#rough)" opacity=".94">
    <g transform="translate(600 588) rotate(-50) scale(1.04)" fill="url(#wingBackL)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(600 592) rotate(51) scale(-1.03 1.01)" fill="url(#wingBackR)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(600 604) rotate(-27) scale(1.16 1.06)" fill="url(#wingMidL)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(600 608) rotate(26) scale(-1.13 1.04)" fill="url(#wingMidR)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
  </g>

  <!-- Тёплые блики на задних лепестках -->
  <g filter="url(#blur14)" opacity=".35">
    <ellipse cx="430" cy="560" rx="130" ry="70" fill="#ffbd70" transform="rotate(-32 430 560)"/>
    <ellipse cx="780" cy="565" rx="130" ry="70" fill="#ffb568" transform="rotate(32 780 565)"/>
  </g>

  <!-- Центральная капсула -->
  <g filter="url(#rough)">
    <path d="M 600 428 C 540 446 498 520 502 612 C 506 704 546 782 600 806 C 656 782 696 704 699 612 C 702 520 660 446 600 428 Z" fill="url(#podGrad)"/>
    <path d="M 604 452 C 566 500 556 586 570 676 C 578 720 588 760 600 800" fill="none" stroke="#2c1d13" stroke-width="8" opacity=".38" filter="url(#blur4)"/>
    <path d="M 622 458 C 650 514 654 598 636 690 C 629 728 615 768 600 800" fill="none" stroke="#ffe3b7" stroke-width="6" opacity=".34" filter="url(#blur4)"/>
  </g>

  <!-- Средние и передние лепестки -->
  <g filter="url(#rough)">
    <g transform="translate(600 622) rotate(2) scale(1.09 1.06)" fill="url(#wingMidR)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(600 626) rotate(-4) scale(-1.06 1.05)" fill="url(#wingMidL)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(604 650) rotate(31) scale(.92 .96)" fill="url(#wingFrontR)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(598 652) rotate(-33) scale(-.9 .94)" fill="url(#wingFrontL)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(602 678) rotate(54) scale(.68 .74)" fill="url(#wingLow)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
    <g transform="translate(598 680) rotate(-53) scale(-.66 .72)" fill="url(#wingLow)">
      <use href="#wingShape" xlink:href="#wingShape"/>
    </g>
  </g>

  <!-- Свет: часть ламп спрятана между слоями -->
  <g>
    ${orb(448, 590, 22, 500, 540, 0.45)}
    ${orb(758, 600, 21, 706, 548, 0.45)}
    ${orb(600, 522, 26, 600, 470, 0.5)}
  </g>

  <!-- Передние лампы и подвесные детали -->
  <g>
    <line x1="600" y1="800" x2="600" y2="1010" stroke="url(#finial)" stroke-width="4"/>
    <path d="M 600 1004 L 622 1052 L 600 1094 L 578 1052 Z" fill="url(#finial)" filter="url(#roughFine)"/>
    <line x1="520" y1="744" x2="486" y2="852" stroke="#a8875e" stroke-width="2.2"/>
    ${orb(486, 880, 17, 486, 856, 0.55)}
    <line x1="682" y1="748" x2="716" y2="846" stroke="#a8875e" stroke-width="2.2"/>
    ${orb(716, 874, 16, 716, 850, 0.55)}
    <line x1="600" y1="760" x2="600" y2="842" stroke="#a8875e" stroke-width="2.4"/>
    ${orb(600, 890, 34, 600, 846, 190, 0.72)}
  </g>

  <!-- Пылинки в тёплом свете -->
  <g fill="#ffe4ba">
    <circle cx="322" cy="488" r="2.2" opacity=".5"/>
    <circle cx="854" cy="520" r="1.7" opacity=".42"/>
    <circle cx="240" cy="760" r="1.6" opacity=".34"/>
    <circle cx="910" cy="812" r="2" opacity=".4"/>
    <circle cx="700" cy="350" r="1.5" opacity=".35"/>
    <circle cx="506" cy="952" r="1.8" opacity=".35"/>
    <circle cx="156" cy="628" r="1.4" opacity=".25"/>
    <circle cx="1010" cy="1050" r="1.6" opacity=".22"/>
    <circle cx="822" cy="986" r="1.4" opacity=".3"/>
    <circle cx="388" cy="1082" r="1.8" opacity=".2"/>
  </g>

  ${vignette(W, H, 0.62)}
  ${grain(W, H, 0.34)}
  <rect width="${W}" height="${H}" filter="url(#grainFine)" opacity=".14" style="mix-blend-mode:soft-light"/>
  `;

  // Объявляем форму лепестка в defs после defs-блока
  return svgDoc(W, H, `${body}<defs><g id="wingShape">${wing}</g></defs>`);
}

/* ------------------------------------------------------------------ */
/*  02. «Меридиан» — горизонтальный светильник в интерьере             */
/* ------------------------------------------------------------------ */

function meridian() {
  const W = 1400;
  const H = 1050;

  const vaseBranch = (d, leaves) => `
    <path d="${d}" fill="none" stroke="#4c4134" stroke-width="4" stroke-linecap="round"/>
    ${leaves}
  `;

  const tinyLeaf = (x, y, rot, s = 1, fill = "#5f664f") =>
    `<ellipse cx="${x}" cy="${y}" rx="${18 * s}" ry="${6.5 * s}" fill="${fill}" transform="rotate(${rot} ${x} ${y})"/>`;

  const body = `
  <defs>
    ${commonDefs({ seed: 22 })}
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="4" seed="9" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#cdbda7"/>
      <stop offset="0.42" stop-color="#b3a28d"/>
      <stop offset="0.78" stop-color="#8d7e6c"/>
      <stop offset="1" stop-color="#6e6254"/>
    </linearGradient>
    <radialGradient id="wallSun" cx="24%" cy="26%" r="58%">
      <stop offset="0" stop-color="#fff1d8" stop-opacity=".62"/>
      <stop offset="0.55" stop-color="#f2ddbe" stop-opacity=".18"/>
      <stop offset="1" stop-color="#f2ddbe" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunBeam" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0" stop-color="#fff4dd" stop-opacity=".5"/>
      <stop offset="0.7" stop-color="#ffe7c0" stop-opacity=".13"/>
      <stop offset="1" stop-color="#ffe7c0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="tableTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5e442f"/>
      <stop offset="0.22" stop-color="#463122"/>
      <stop offset="0.6" stop-color="#2f2118"/>
      <stop offset="1" stop-color="#1d1410"/>
    </linearGradient>
    <linearGradient id="tableEdge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a5a3d"/>
      <stop offset="0.35" stop-color="#3a281c"/>
      <stop offset="1" stop-color="#1c130e"/>
    </linearGradient>
    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6e7cf"/>
      <stop offset="0.3" stop-color="#dfc5a3"/>
      <stop offset="0.68" stop-color="#b18f6d"/>
      <stop offset="1" stop-color="#775c45"/>
    </linearGradient>
    <linearGradient id="barShadow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3b2c20"/>
      <stop offset="1" stop-color="#22170f"/>
    </linearGradient>
    <linearGradient id="cable" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3a2c20"/>
      <stop offset="0.5" stop-color="#8e7355"/>
      <stop offset="1" stop-color="#3b2c20"/>
    </linearGradient>
    <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe1ac" stop-opacity=".52"/>
      <stop offset="0.55" stop-color="#ffd090" stop-opacity=".16"/>
      <stop offset="1" stop-color="#ffd090" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="vaseGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e3d0b3"/>
      <stop offset="0.45" stop-color="#c4ab8c"/>
      <stop offset="1" stop-color="#7d6a56"/>
    </linearGradient>
    <linearGradient id="bowlGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7e5d49"/>
      <stop offset="0.5" stop-color="#574034"/>
      <stop offset="1" stop-color="#2e211b"/>
    </linearGradient>
    <radialGradient id="warmHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd28e" stop-opacity=".62"/>
      <stop offset="0.5" stop-color="#ffbe70" stop-opacity=".22"/>
      <stop offset="1" stop-color="#ffbe70" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lightPool" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffcf8e" stop-opacity=".6"/>
      <stop offset="0.55" stop-color="#ffbf74" stop-opacity=".2"/>
      <stop offset="1" stop-color="#ffbf74" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="barClip">
      <path d="M 270 352 C 322 336 420 342 500 334 C 640 322 780 342 920 332 C 1020 326 1090 338 1132 350 C 1146 360 1140 381 1118 389 C 1060 409 980 396 900 403 C 760 415 640 398 520 409 C 420 417 330 403 284 393 C 260 384 252 363 270 352 Z"/>
    </clipPath>
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#wallSun)"/>
  <g opacity=".26" filter="url(#blur40)">
    <ellipse cx="1140" cy="240" rx="300" ry="380" fill="#5f5347"/>
    <ellipse cx="840" cy="760" rx="420" ry="220" fill="#706254"/>
    <ellipse cx="210" cy="600" rx="260" ry="300" fill="#d9c7ad"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".32" style="mix-blend-mode:soft-light"/>

  <!-- Солнечный луч из окна слева -->
  <path d="M -80 0 L 640 0 L 250 760 L -80 590 Z" fill="url(#sunBeam)" filter="url(#blur24)" opacity=".8"/>
  <path d="M 292 0 L 330 0 L -42 566 L -80 542 Z" fill="#7c6c5a" opacity=".15" filter="url(#blur14)"/>

  <!-- Тёплое свечение от светильника -->
  <ellipse cx="700" cy="440" rx="570" ry="270" fill="url(#warmHalo)"/>

  <!-- Стол -->
  <path d="M 0 846 L 1400 812 L 1400 1050 L 0 1050 Z" fill="url(#tableTop)"/>
  <path d="M 0 846 L 1400 812" fill="none" stroke="#c79d6e" stroke-width="3" opacity=".5"/>
  <path d="M 0 862 L 1400 827" fill="none" stroke="#1a110c" stroke-width="9" opacity=".38" filter="url(#blur2)"/>
  <ellipse cx="700" cy="892" rx="520" ry="88" fill="url(#lightPool)" opacity=".85"/>
  <!-- Блики на столе -->
  <g opacity=".22" filter="url(#blur8)">
    <path d="M 510 900 C 620 878 820 880 960 898" fill="none" stroke="#ffd9a3" stroke-width="14"/>
    <path d="M 580 934 C 690 920 810 922 900 934" fill="none" stroke="#ffd09a" stroke-width="10"/>
  </g>

  <!-- Ваза с сухими ветвями слева -->
  <g>
    <ellipse cx="402" cy="884" rx="86" ry="13" fill="#140d09" opacity=".44" filter="url(#blur8)"/>
    <g>
      ${vaseBranch("M 360 752 C 346 676 326 610 292 552", tinyLeaf(330, 640, -58, 1.05, "#6b6a51") + tinyLeaf(310, 588, -46, 0.9, "#7b775b") + tinyLeaf(346, 690, -64, 0.9, "#565b48"))}
      ${vaseBranch("M 366 750 C 378 658 396 594 436 522", tinyLeaf(392, 622, -62, 1.1, "#6e6f55") + tinyLeaf(412, 564, -48, 0.95, "#8a8467") + tinyLeaf(376, 678, -70, 0.85, "#565b48"))}
      ${vaseBranch("M 370 750 C 398 690 436 648 486 616", tinyLeaf(424, 660, -32, 1.05, "#6b6a51") + tinyLeaf(460, 632, -22, 0.85, "#7e7b5f"))}
      ${vaseBranch("M 355 752 C 330 702 292 676 250 660", tinyLeaf(310, 688, 24, 1.0, "#5c604b") + tinyLeaf(276, 668, 14, 0.9, "#76765c"))}
    </g>
    <path d="M 335 884 C 318 862 322 830 338 806 C 348 788 351 768 345 748 L 385 748 C 379 768 382 788 392 806 C 408 830 412 862 395 884 Z" fill="url(#vaseGrad)" filter="url(#roughFine)"/>
    <ellipse cx="365" cy="748" rx="22" ry="7" fill="#6d5c4a"/>
    <ellipse cx="365" cy="747" rx="16" ry="4.5" fill="#3c3027"/>
    <path d="M 344 814 C 338 838 340 860 350 876" fill="none" stroke="#fff2de" stroke-width="5" stroke-linecap="round" opacity=".42" filter="url(#blur2)"/>
  </g>

  <!-- Невысокая чаша справа -->
  <g>
    <ellipse cx="1092" cy="888" rx="95" ry="13" fill="#120c08" opacity=".4" filter="url(#blur8)"/>
    <path d="M 1010 848 C 1020 878 1050 890 1092 890 C 1134 890 1164 878 1174 848 C 1136 856 1048 856 1010 848 Z" fill="url(#bowlGrad)"/>
    <ellipse cx="1092" cy="848" rx="82" ry="12" fill="#8d6c56"/>
    <ellipse cx="1092" cy="849" rx="70" ry="8" fill="#3b2b22"/>
    <path d="M 1026 858 C 1040 874 1060 880 1080 882" fill="none" stroke="#d7b18e" stroke-width="4" stroke-linecap="round" opacity=".4" filter="url(#blur2)"/>
  </g>

  <!-- Подвесы -->
  <ellipse cx="358" cy="0" rx="28" ry="11" fill="#3e2f22"/>
  <ellipse cx="1040" cy="0" rx="28" ry="11" fill="#3e2f22"/>
  <line x1="370" y1="0" x2="372" y2="346" stroke="url(#cable)" stroke-width="3.5"/>
  <line x1="1032" y1="0" x2="1028" y2="336" stroke="url(#cable)" stroke-width="3.5"/>

  <!-- Световые конусы вниз -->
  <g opacity=".85" filter="url(#blur14)">
    <path d="M 340 380 L 236 846 L 466 846 L 432 398 Z" fill="url(#cone)"/>
    <path d="M 492 394 L 418 852 L 684 852 L 612 402 Z" fill="url(#cone)"/>
    <path d="M 668 400 L 692 852 L 934 852 L 812 398 Z" fill="url(#cone)"/>
    <path d="M 852 392 L 934 846 L 1146 838 L 1010 372 Z" fill="url(#cone)" opacity=".8"/>
  </g>

  <!-- Тень от светильника на стене -->
  <path d="M 310 430 C 360 412 460 418 540 410 C 680 398 820 418 960 408 C 1050 402 1122 414 1168 428 C 1182 438 1176 460 1150 468 C 1090 488 1010 476 930 482 C 790 494 670 478 550 488 C 450 496 360 482 314 470 C 290 460 288 442 310 430 Z" fill="url(#barShadow)" opacity=".32" filter="url(#blur24)"/>

  <!-- Корпус светильника -->
  <g filter="url(#rough)">
    <path d="M 270 352 C 322 336 420 342 500 334 C 640 322 780 342 920 332 C 1020 326 1090 338 1132 350 C 1146 360 1140 381 1118 389 C 1060 409 980 396 900 403 C 760 415 640 398 520 409 C 420 417 330 403 284 393 C 260 384 252 363 270 352 Z" fill="url(#barGrad)"/>
  </g>
  <!-- Фактура и борозды на корпусе -->
  <g clip-path="url(#barClip)">
    <g fill="none" stroke-linecap="round" filter="url(#roughFine)">
      <path d="M 300 362 C 460 350 640 360 820 350 C 950 344 1050 346 1120 358" stroke="#fff4e0" stroke-width="11" opacity=".48" filter="url(#blur4)"/>
      <path d="M 310 380 C 450 374 560 388 720 378 C 860 370 1010 384 1110 372" stroke="#6e523b" stroke-width="6" opacity=".42"/>
      <path d="M 360 398 C 500 406 660 392 800 398 C 920 404 1010 392 1090 384" stroke="#4b3627" stroke-width="8" opacity=".34" filter="url(#blur2)"/>
      <path d="M 430 350 C 580 336 730 352 880 342 C 990 336 1058 346 1100 352" stroke="#a48260" stroke-width="5" opacity=".5"/>
      <path d="M 520 384 C 600 376 698 386 780 376" stroke="#fff0d8" stroke-width="4" opacity=".34"/>
    </g>
    <rect x="250" y="320" width="910" height="110" filter="url(#grainFine)" opacity=".34" style="mix-blend-mode:overlay"/>
  </g>
  <!-- Светящаяся нижняя кромка -->
  <path d="M 292 391 C 342 402 424 410 520 404 C 640 394 760 410 900 399 C 980 393 1058 402 1112 386" fill="none" stroke="#ffe2ad" stroke-width="10" stroke-linecap="round" opacity=".9" filter="url(#blur4)"/>
  <path d="M 330 397 C 430 407 560 399 700 401 C 830 401 960 398 1080 389" fill="none" stroke="#fff2d6" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>

  ${vignette(W, H, 0.46)}
  ${grain(W, H, 0.32)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  03. «Ореол» — подвесное кольцо со светящейся внутренней кромкой     */
/* ------------------------------------------------------------------ */

function oreol() {
  const W = 1200;
  const H = 1500;
  const cx = 600;
  const cy = 720;
  const R = 300;

  const drops = [
    { angle: 141, len: 58, r: 13, glow: 0.5 },
    { angle: 124, len: 108, r: 16, glow: 0.55 },
    { angle: 108, len: 168, r: 19, glow: 0.6 },
    { angle: 90, len: 226, r: 25, glow: 0.75 },
    { angle: 72, len: 150, r: 18, glow: 0.6 },
    { angle: 56, len: 96, r: 15, glow: 0.55 },
    { angle: 40, len: 54, r: 12, glow: 0.5 },
  ];

  const dropMarkup = drops
    .map(({ angle, len, r, glow }) => {
      const rad = (angle * Math.PI) / 180;
      const x = cx + R * Math.cos(rad);
      const y = cy + R * Math.sin(rad);
      const ex = x;
      const ey = y + len;
      return `
        <line x1="${x}" y1="${y + 20}" x2="${ex}" y2="${ey - r}" stroke="#9d7e58" stroke-width="2.2" opacity=".8"/>
        <circle cx="${ex}" cy="${ey}" r="${r + 12}" fill="url(#glowWarm)" opacity="${glow * 1.5}" filter="url(#blur14)"/>
        <circle cx="${ex}" cy="${ey}" r="${r}" fill="url(#orbGrad)"/>
        <ellipse cx="${ex - r * 0.25}" cy="${ey - r * 0.26}" rx="${r * 0.34}" ry="${r * 0.25}" fill="#fffaf0" opacity=".7" filter="url(#blur2)"/>
      `;
    })
    .join("");

  const body = `
  <defs>
    ${commonDefs({ seed: 33, roughScale: 12, roughFreq: 0.028 })}
    <radialGradient id="bg" cx="50%" cy="47%" r="70%">
      <stop offset="0" stop-color="#33261c"/>
      <stop offset="0.46" stop-color="#1c1611"/>
      <stop offset="0.82" stop-color="#110e0c"/>
      <stop offset="1" stop-color="#0a0908"/>
    </radialGradient>
    <radialGradient id="halo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffc377" stop-opacity=".42"/>
      <stop offset="0.55" stop-color="#f2a458" stop-opacity=".16"/>
      <stop offset="1" stop-color="#f2a458" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowWarm" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd28e" stop-opacity=".95"/>
      <stop offset="0.5" stop-color="#ffac52" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ff9f3f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orbGrad" cx="42%" cy="36%" r="68%">
      <stop offset="0" stop-color="#fffaf0"/>
      <stop offset="0.36" stop-color="#ffe0a4"/>
      <stop offset="0.8" stop-color="#e29a4c"/>
      <stop offset="1" stop-color="#96501f"/>
    </radialGradient>
    <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#54402e"/>
      <stop offset="0.3" stop-color="#8e6b4a"/>
      <stop offset="0.58" stop-color="#c89a68"/>
      <stop offset="0.82" stop-color="#8d6846"/>
      <stop offset="1" stop-color="#4d3828"/>
    </linearGradient>
    <linearGradient id="ringRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe0a8" stop-opacity=".15"/>
      <stop offset="0.5" stop-color="#ffd695" stop-opacity=".5"/>
      <stop offset="1" stop-color="#ffe6b8" stop-opacity=".95"/>
    </linearGradient>
    <linearGradient id="cable" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4a3928"/>
      <stop offset="0.5" stop-color="#ba986b"/>
      <stop offset="1" stop-color="#433224"/>
    </linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#493725"/>
      <stop offset="0.4" stop-color="#d0ad78"/>
      <stop offset="0.65" stop-color="#99764d"/>
      <stop offset="1" stop-color="#382919"/>
    </linearGradient>
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.01 0.016" numOctaves="4" seed="4" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <mask id="arcHighlight">
      <rect width="${W}" height="${H}" fill="#000"/>
      <rect x="0" y="0" width="${W}" height="${H}" fill="url(#ringRim)"/>
    </mask>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g opacity=".5" filter="url(#blur40)">
    <ellipse cx="180" cy="300" rx="260" ry="340" fill="#38291d"/>
    <ellipse cx="1040" cy="1180" rx="320" ry="380" fill="#090807"/>
    <ellipse cx="940" cy="260" rx="240" ry="280" fill="#3d2d20" opacity=".7"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".26" style="mix-blend-mode:soft-light"/>
  <ellipse cx="${cx}" cy="${cy}" rx="540" ry="540" fill="url(#halo)"/>

  <!-- Подвес -->
  <rect x="548" y="28" width="104" height="32" rx="11" fill="url(#brass)"/>
  <rect x="567" y="56" width="66" height="11" rx="5.5" fill="#332519"/>
  <line x1="600" y1="66" x2="600" y2="${cy - R + 20}" stroke="url(#cable)" stroke-width="3.2"/>
  <line x1="600" y1="66" x2="${cx - 212}" y2="${cy - 208}" stroke="url(#cable)" stroke-width="2.2" opacity=".8"/>
  <line x1="600" y1="66" x2="${cx + 214}" y2="${cy - 204}" stroke="url(#cable)" stroke-width="2.2" opacity=".8"/>

  <!-- Мягкая тень кольца -->
  <circle cx="${cx + 6}" cy="${cy + 26}" r="${R + 10}" fill="none" stroke="#070605" stroke-width="72" opacity=".62" filter="url(#blur24)"/>

  <!-- Кольцо -->
  <g>
    <circle cx="${cx}" cy="${cy}" r="${R + 2}" fill="none" stroke="#2c2017" stroke-width="72" filter="url(#rough)"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="url(#ringGrad)" stroke-width="58" filter="url(#rough)"/>
    <!-- Поры и борозды фактуры -->
    <g fill="none" stroke-linecap="round" filter="url(#roughFine)">
      <circle cx="${cx}" cy="${cy}" r="${R + 14}" stroke="#1d140e" stroke-width="9" stroke-dasharray="24 80 42 130 18 70 55 110" opacity=".3"/>
      <circle cx="${cx}" cy="${cy}" r="${R - 2}" stroke="#f3d3a6" stroke-width="7" stroke-dasharray="60 160 30 210 90 140" opacity=".22"/>
      <circle cx="${cx}" cy="${cy}" r="${R + 4}" stroke="#39281b" stroke-width="5" stroke-dasharray="14 120 70 90 36 160" opacity=".34"/>
      <circle cx="${cx}" cy="${cy}" r="${R - 16}" stroke="#4b3423" stroke-width="11" stroke-dasharray="110 210 40 160" opacity=".26"/>
    </g>
    <!-- Внутренняя светящаяся кромка -->
    <circle cx="${cx}" cy="${cy}" r="${R - 30}" fill="none" stroke="#ffcf8e" stroke-width="18" opacity=".55" filter="url(#blur8)"/>
    <circle cx="${cx}" cy="${cy}" r="${R - 29}" fill="none" stroke="#ffe3b1" stroke-width="3.2" opacity=".92"/>
    <!-- Нижний внешний блик -->
    <path d="M 366 936 A 300 300 0 0 0 842 932" fill="none" stroke="#ffd89b" stroke-width="5" stroke-linecap="round" opacity=".55" filter="url(#blur2)"/>
    <path d="M 330 470 A 300 300 0 0 1 520 430" fill="none" stroke="#ffdca6" stroke-width="4" stroke-linecap="round" opacity=".34" filter="url(#blur2)"/>
  </g>

  <!-- Внутреннее свечение -->
  <ellipse cx="${cx}" cy="${cy}" rx="230" ry="230" fill="url(#halo)" opacity=".55" filter="url(#blur24)"/>

  <!-- Подвески -->
  <g>${dropMarkup}</g>

  <!-- Пылинки -->
  <g fill="#ffe6c2">
    <circle cx="270" cy="420" r="2" opacity=".45"/>
    <circle cx="950" cy="578" r="1.6" opacity=".36"/>
    <circle cx="858" cy="1172" r="1.8" opacity=".32"/>
    <circle cx="388" cy="1118" r="1.5" opacity=".35"/>
    <circle cx="756" cy="348" r="1.4" opacity=".3"/>
    <circle cx="244" cy="880" r="1.7" opacity=".25"/>
    <circle cx="980" cy="900" r="1.5" opacity=".25"/>
  </g>

  ${vignette(W, H, 0.66)}
  ${grain(W, H, 0.34)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  04. «Утёс» — рельефная стена под скальный массив                    */
/* ------------------------------------------------------------------ */

function utes() {
  const W = 1400;
  const H = 1050;

  const slabGrads = [
    ["#f0dfc4", "#c3aa8b", "#937a61"], // 0 — самый светлый, левый
    ["#e4d0b3", "#b89f81", "#88715a"],
    ["#d6c0a2", "#a98f73", "#7d6753"],
    ["#c4ac8f", "#967e66", "#6d5a48"],
    ["#e9d5b9", "#bfa586", "#8c735a"],
    ["#d2bb9c", "#a48a6f", "#79634f"],
    ["#bda589", "#8f7861", "#675443"],
    ["#c9b295", "#9b836a", "#725d4b"],
    ["#a48d74", "#7b6754", "#584738"],
  ];

  const slabs = [
    // 8 — крайний правый
    {
      pts: "1182 146 1238 106 1268 132 1312 102 1314 512 1302 846 1244 862 1182 836",
      i: 8,
      ridges: ["M 1222 190 C 1206 360 1218 560 1202 810", "M 1264 160 C 1270 350 1262 640 1272 838"],
      facets: [
        ["1182 146 1238 106 1230 496 1182 836", "#fff1da", 0.08],
        ["1290 120 1312 102 1314 512 1302 846 1284 840", "#160f0a", 0.26],
      ],
    },
    // 7
    {
      pts: "1058 182 1112 122 1148 148 1174 110 1214 146 1212 520 1204 850 1142 868 1058 840",
      i: 7,
      ridges: ["M 1084 218 C 1100 390 1082 620 1098 830", "M 1150 188 C 1142 380 1158 598 1140 840"],
      facets: [
        ["1058 182 1112 122 1104 498 1058 840", "#fff3de", 0.2],
        ["1188 136 1214 146 1212 520 1204 850 1180 842", "#170f0a", 0.24],
      ],
    },
    // 6
    {
      pts: "938 132 988 90 1022 120 1054 92 1092 148 1088 506 1094 840 1034 870 938 842",
      i: 6,
      ridges: ["M 966 164 C 974 330 956 520 974 748 C 978 790 976 820 972 836", "M 1026 130 C 1018 310 1038 520 1018 780"],
      facets: [
        ["938 132 988 90 982 480 938 842", "#fff1d9", 0.22],
        ["1066 112 1092 148 1088 506 1094 840 1066 832", "#1b120c", 0.24],
      ],
    },
    // 5
    {
      pts: "806 192 864 144 904 172 936 104 976 138 962 502 974 848 906 874 806 846",
      i: 5,
      ridges: ["M 836 222 C 850 394 826 590 850 814", "M 900 178 C 888 358 912 560 890 846"],
      facets: [
        ["806 192 864 144 850 500 806 846", "#fff2dc", 0.2],
        ["950 120 976 138 962 502 974 848 944 838", "#1b120c", 0.25],
      ],
    },
    // 4
    {
      pts: "668 160 720 108 762 140 800 184 810 516 804 852 742 872 668 842",
      i: 4,
      ridges: ["M 700 196 C 712 380 690 602 716 824", "M 760 152 C 748 350 776 566 750 842"],
      facets: [
        ["668 160 720 108 704 496 668 842", "#fff4e0", 0.24],
        ["782 168 810 184 810 516 804 852 780 842", "#150e09", 0.27],
      ],
    },
    // 3
    {
      pts: "534 206 588 154 624 178 658 118 692 162 690 518 698 846 630 872 534 840",
      i: 3,
      ridges: ["M 566 240 C 578 410 552 630 580 828", "M 626 186 C 614 380 642 574 616 844"],
      facets: [
        ["534 206 588 154 578 500 534 840", "#fff1da", 0.18],
        ["674 136 692 162 690 518 698 846 672 840", "#1a120c", 0.27],
      ],
    },
    // 2
    {
      pts: "398 138 452 96 490 130 528 164 538 500 530 850 466 870 398 842",
      i: 2,
      ridges: ["M 432 172 C 446 354 420 590 448 826", "M 488 132 C 478 322 506 588 480 840"],
      facets: [
        ["398 138 452 96 438 486 398 842", "#fff1da", 0.22],
        ["512 154 538 164 538 500 530 850 506 840", "#18100b", 0.26],
      ],
    },
    // 1
    {
      pts: "268 196 322 146 358 172 392 104 430 144 420 504 432 850 362 876 268 844",
      i: 1,
      ridges: ["M 300 230 C 314 406 288 624 316 826", "M 358 180 C 348 370 376 568 350 848", "M 398 134 C 392 330 408 540 394 832"],
      facets: [
        ["268 196 322 146 308 494 268 844", "#fff1d8", 0.22],
        ["410 130 430 144 420 504 432 850 406 844", "#18100b", 0.25],
      ],
    },
    // 0 — крайний левый, самый светлый
    {
      pts: "140 172 192 118 232 144 270 198 276 504 268 846 208 872 140 838",
      i: 0,
      ridges: ["M 170 206 C 186 396 162 610 188 828", "M 230 154 C 218 344 244 580 220 848", "M 262 232 C 258 430 266 640 258 832"],
      facets: [
        ["140 172 192 118 180 490 140 838", "#fff6e6", 0.24],
        ["254 190 276 198 276 504 268 846 248 842", "#1b120c", 0.28],
      ],
    },
  ];

  const slabMarkup = slabs
    .map((s, idx) => {
      const facet = s.facets
        .map(
          ([pts, col, op]) =>
            `<polygon points="${pts}" fill="${col}" opacity="${op}"/>`,
        )
        .join("");
      const ridges = s.ridges
        .map(
          (d) =>
            `<path d="${d}" fill="none" stroke="#23170f" stroke-width="3.2" stroke-linecap="round" opacity=".3"/>
             <path d="${d}" fill="none" stroke="#ffe8c6" stroke-width="1.8" stroke-linecap="round" opacity=".26" transform="translate(-5 2)"/>`,
        )
        .join("");
      return `
        <g>
          <polygon points="${s.pts}" fill="#120c08" opacity=".5" filter="url(#blur14)" transform="translate(26 14)"/>
          <polygon points="${s.pts}" fill="url(#slab${idx})" filter="url(#rough)"/>
          <g clip-path="url(#clipSlab${idx})">
            ${facet}
            ${ridges}
            <polygon points="0 0 0 0" />
          </g>
        </g>
      `;
    })
    .join("");

  const gradients = slabs
    .map((s) => {
      const g = slabGrads[s.i];
      return `
        <linearGradient id="slab${slabs.indexOf(s)}" x1="0" y1="0" x2="1" y2="0.16">
          <stop offset="0" stop-color="${g[0]}"/>
          <stop offset="0.42" stop-color="${g[1]}"/>
          <stop offset="1" stop-color="${g[2]}"/>
        </linearGradient>
        <clipPath id="clipSlab${slabs.indexOf(s)}"><polygon points="${s.pts}"/></clipPath>
      `;
    })
    .join("");

  const body = `
  <defs>
    ${commonDefs({ seed: 44, roughScale: 11, roughFreq: 0.032 })}
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="6" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0" stop-color="#d8c7af"/>
      <stop offset="0.45" stop-color="#aa957d"/>
      <stop offset="1" stop-color="#675a4c"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="18%" cy="22%" r="60%">
      <stop offset="0" stop-color="#fff1d8" stop-opacity=".7"/>
      <stop offset="0.55" stop-color="#f0d8b6" stop-opacity=".16"/>
      <stop offset="1" stop-color="#f0d8b6" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunWedge" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0" stop-color="#fff2da" stop-opacity=".46"/>
      <stop offset="0.65" stop-color="#ffe3b8" stop-opacity=".14"/>
      <stop offset="1" stop-color="#ffe3b8" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#736250"/>
      <stop offset="0.4" stop-color="#544638"/>
      <stop offset="1" stop-color="#30261e"/>
    </linearGradient>
    <linearGradient id="panelDark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#100b08" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#100b08" stop-opacity=".18"/>
      <stop offset="1" stop-color="#0d0907" stop-opacity=".62"/>
    </linearGradient>
    <linearGradient id="consoleTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7c6046"/>
      <stop offset="0.3" stop-color="#513c2b"/>
      <stop offset="1" stop-color="#2c1f16"/>
    </linearGradient>
    <linearGradient id="consoleLeg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4c3829"/>
      <stop offset="0.5" stop-color="#2e2017"/>
      <stop offset="1" stop-color="#1b120d"/>
    </linearGradient>
    <linearGradient id="vaseGrad" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0" stop-color="#f0e2cc"/>
      <stop offset="0.48" stop-color="#c7b298"/>
      <stop offset="1" stop-color="#7c6b59"/>
    </linearGradient>
    <radialGradient id="vaseGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffd9a6" stop-opacity=".3"/>
      <stop offset="1" stop-color="#ffd9a6" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="panelClip">
      <path d="M 140 150 L 272 120 L 400 140 L 536 108 L 670 132 L 806 118 L 940 150 L 1080 108 L 1210 128 L 1314 102 L 1304 858 L 1182 842 L 1058 858 L 938 846 L 806 862 L 668 842 L 534 860 L 398 846 L 268 862 L 140 838 Z"/>
    </clipPath>
    ${gradients}
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#sunGlow)"/>
  <g opacity=".24" filter="url(#blur40)">
    <ellipse cx="1260" cy="240" rx="260" ry="380" fill="#40352c"/>
    <ellipse cx="1010" cy="700" rx="370" ry="240" fill="#5d5043"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".26" style="mix-blend-mode:soft-light"/>

  <!-- Солнечный свет слева -->
  <path d="M -100 0 L 520 0 L 240 900 L -100 690 Z" fill="url(#sunWedge)" filter="url(#blur24)" opacity=".75"/>

  <!-- Тень от рельефа на стене -->
  <path d="M 140 150 L 270 120 L 400 140 L 536 108 L 670 132 L 806 118 L 940 150 L 1080 108 L 1210 128 L 1314 102 L 1306 864 L 1318 884 L 1420 900 L 1420 140 L 140 150 Z" fill="#120d09" opacity=".42" filter="url(#blur24)" transform="translate(26 24)"/>

  <!-- Скальный рельеф -->
  <g>
    ${slabMarkup}
    <!-- Передние выступы -->
    <g>
      <polygon points="286 738 356 690 430 724 448 798 428 858 348 872 282 842" fill="#140d09" opacity=".45" filter="url(#blur14)" transform="translate(22 12)"/>
      <polygon points="286 738 356 690 430 724 448 798 428 858 348 872 282 842" fill="url(#frontBlock)" filter="url(#rough)"/>
      <path d="M 296 750 L 354 704 L 366 790 L 318 844" fill="none" stroke="#fff2dd" stroke-width="10" stroke-linejoin="round" opacity=".22" filter="url(#blur4)"/>
      <polygon points="782 704 858 668 926 702 938 792 902 864 826 870 772 826" fill="#140d09" opacity=".45" filter="url(#blur14)" transform="translate(22 12)"/>
      <polygon points="782 704 858 668 926 702 938 792 902 864 826 870 772 826" fill="url(#frontBlock2)" filter="url(#rough)"/>
      <path d="M 800 716 L 850 688 M 884 716 L 906 800 L 862 848" fill="none" stroke="#ffe6c3" stroke-width="8" stroke-linecap="round" opacity=".2" filter="url(#blur4)"/>
    </g>
    <!-- Общая светотень по рельефу -->
    <g clip-path="url(#panelClip)">
      <rect x="140" y="80" width="1180" height="800" fill="url(#panelDark)"/>
      <rect x="140" y="80" width="1180" height="800" filter="url(#grain)" opacity=".44" style="mix-blend-mode:overlay"/>
      <rect x="140" y="80" width="1180" height="800" filter="url(#plaster)" opacity=".34" style="mix-blend-mode:soft-light"/>
    </g>
  </g>

  <!-- Пол -->
  <rect x="0" y="874" width="${W}" height="176" fill="url(#floor)"/>
  <path d="M 0 874 L 1400 874" fill="none" stroke="#2e241c" stroke-width="5" opacity=".55"/>
  <path d="M 0 880 L 1400 880" fill="none" stroke="#c8ab87" stroke-width="2" opacity=".22"/>
  <g opacity=".3" filter="url(#blur24)">
    <ellipse cx="640" cy="905" rx="520" ry="34" fill="#120c08"/>
    <ellipse cx="1110" cy="992" rx="260" ry="30" fill="#120c08"/>
  </g>

  <!-- Консоль -->
  <g>
    <rect x="838" y="1016" width="26" height="0" fill="none"/>
    <ellipse cx="1090" cy="1008" rx="290" ry="24" fill="#0f0a07" opacity=".5" filter="url(#blur14)"/>
    <rect x="876" y="884" width="26" height="122" fill="url(#consoleLeg)"/>
    <rect x="1262" y="884" width="26" height="122" fill="url(#consoleLeg)"/>
    <rect x="846" y="862" width="470" height="32" fill="url(#consoleTop)"/>
    <rect x="846" y="862" width="470" height="4" fill="#d0aa7d" opacity=".48"/>
    <rect x="846" y="890" width="470" height="7" fill="#160f0a" opacity=".4" filter="url(#blur2)"/>
  </g>

  <!-- Ваза с ветвями на консоли -->
  <g>
    <ellipse cx="1124" cy="822" rx="150" ry="150" fill="url(#vaseGlow)"/>
    <!-- Тень вазы и ветвей на рельефе -->
    <g opacity=".28" filter="url(#blur14)" transform="translate(66 28)">
      <path d="M 1042 862 C 1018 820 1026 770 1052 728 C 1066 704 1068 674 1060 640 L 1114 640 C 1106 674 1110 704 1126 728 C 1152 770 1158 820 1136 862 Z" fill="#100b08"/>
      <path d="M 1086 642 C 1070 560 1042 500 1002 446 M 1088 642 C 1100 540 1128 470 1176 402 M 1088 644 C 1120 590 1160 556 1210 536" fill="none" stroke="#100b08" stroke-width="10" stroke-linecap="round"/>
    </g>
    <g fill="none" stroke="#514638" stroke-width="4" stroke-linecap="round">
      <path d="M 1084 642 C 1068 560 1040 502 1002 448"/>
      <path d="M 1088 642 C 1100 540 1128 470 1176 404"/>
      <path d="M 1090 644 C 1120 592 1160 558 1212 538"/>
      <path d="M 1086 644 C 1084 594 1082 552 1088 510"/>
    </g>
    <g>
      <ellipse cx="1004" cy="450" rx="19" ry="7" fill="#666b52" transform="rotate(-46 1004 450)"/>
      <ellipse cx="1026" cy="486" rx="17" ry="6" fill="#7a7b5d" transform="rotate(32 1026 486)"/>
      <ellipse cx="1174" cy="408" rx="20" ry="7" fill="#6c6e55" transform="rotate(-52 1174 408)"/>
      <ellipse cx="1146" cy="454" rx="18" ry="6.5" fill="#878467" transform="rotate(28 1146 454)"/>
      <ellipse cx="1208" cy="540" rx="19" ry="7" fill="#76775b" transform="rotate(16 1208 540)"/>
      <ellipse cx="1152" cy="568" rx="17" ry="6" fill="#5c614c" transform="rotate(42 1152 568)"/>
      <ellipse cx="1090" cy="514" rx="18" ry="6.5" fill="#7e7c61" transform="rotate(-66 1090 514)"/>
    </g>
    <path d="M 1042 862 C 1018 820 1026 770 1052 728 C 1066 704 1068 674 1060 640 L 1114 640 C 1106 674 1110 704 1126 728 C 1152 770 1158 820 1136 862 Z" fill="url(#vaseGrad)" filter="url(#roughFine)"/>
    <ellipse cx="1087" cy="641" rx="28" ry="8" fill="#695948"/>
    <ellipse cx="1087" cy="640" rx="21" ry="5.5" fill="#322820"/>
    <path d="M 1052 742 C 1042 780 1046 822 1062 850" fill="none" stroke="#fff4e2" stroke-width="8" stroke-linecap="round" opacity=".42" filter="url(#blur4)"/>
    <ellipse cx="1130" cy="996" rx="18" ry="5" fill="#0f0a07" opacity=".35" filter="url(#blur4)"/>
  </g>

  <g fill="#ffe9c8">
    <circle cx="300" cy="310" r="2" opacity=".42"/>
    <circle cx="910" cy="270" r="1.6" opacity=".3"/>
    <circle cx="540" cy="902" r="1.8" opacity=".26"/>
    <circle cx="650" cy="360" r="1.5" opacity=".34"/>
  </g>

  ${vignette(W, H, 0.52)}
  ${grain(W, H, 0.36)}
  `;

  // Дополнительные градиенты переднего плана
  return svgDoc(
    W,
    H,
    body.replace(
      "<defs>",
      `<defs>
        <linearGradient id="frontBlock" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stop-color="#f2e2c9"/><stop offset="0.5" stop-color="#c3aa8c"/><stop offset="1" stop-color="#8f7660"/>
        </linearGradient>
        <linearGradient id="frontBlock2" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stop-color="#e8d5b8"/><stop offset="0.5" stop-color="#b59b7e"/><stop offset="1" stop-color="#816a55"/>
        </linearGradient>`,
    ),
  );
}

/* ------------------------------------------------------------------ */
/*  05. «Пласт» — панно из слоистого камня                              */
/* ------------------------------------------------------------------ */

function plast() {
  const W = 1200;
  const H = 1500;

  const bandSpecs = [
    { h: 92, c: ["#ecdfca", "#ceb99f", "#a58c72"] },
    { h: 72, c: ["#d9c4a8", "#b99d80", "#8f7660"] },
    { h: 56, c: ["#b99170", "#9a7357", "#7a5a44"] },
    { h: 98, c: ["#e4d3ba", "#c5ae92", "#9d846c"] },
    { h: 68, c: ["#bbb09f", "#978a79", "#746759"] },
    { h: 88, c: ["#dcc6a8", "#bb9e80", "#91755d"] },
    { h: 50, c: ["#aa6c50", "#89543e", "#673f2f"] },
    { h: 94, c: ["#e8d8c1", "#c8b095", "#a0866d"] },
    { h: 72, c: ["#c6ae90", "#a2876c", "#7f6854"] },
    { h: 62, c: ["#938778", "#746a5e", "#574e44"] },
    { h: 86, c: ["#d7c0a2", "#b4987b", "#8c715b"] },
    { h: 70, c: ["#cbb395", "#a78c70", "#826a54"] },
    { h: 62, c: ["#a06d52", "#815641", "#633f30"] },
    { h: 84, c: ["#e6d5bd", "#c4ad91", "#9b826a"] },
  ];

  const rnd = rng(507);
  let y = 118;
  const bandDefs = [];
  const bandsMarkup = [];

  bandSpecs.forEach((spec, i) => {
    bandDefs.push(`
      <linearGradient id="band${i}" x1="0" y1="0" x2="1" y2="0.12">
        <stop offset="0" stop-color="${spec.c[0]}"/>
        <stop offset="0.46" stop-color="${spec.c[1]}"/>
        <stop offset="1" stop-color="${spec.c[2]}"/>
      </linearGradient>
    `);

    const wave = (base, amp, seed) => {
      const r = rng(seed);
      const pts = [];
      for (let x = 60; x <= 1140; x += 90) {
        pts.push([x, base + (r() - 0.5) * amp]);
      }
      return pts;
    };

    const topPts = wave(y, 16, 100 + i * 7);
    const botPts = wave(y + spec.h, 18, 300 + i * 11);
    const line = (pts) => pts.map(([px, py]) => `${px} ${py.toFixed(1)}`).join(" L ");
    const topCurve = `M ${line(topPts)}`;
    const botReverse = [...botPts].reverse();
    const path = `${topCurve} L ${line(botReverse)} Z`;

    const ridgeShade = `M ${line(botPts.map(([px, py]) => [px, py - 2]))}`;
    const ridgeLight = `M ${line(topPts.map(([px, py]) => [px, py + 4]))}`;

    const crackX = 260 + rnd() * 680;
    const crack = `M ${crackX} ${y + 2} l ${8 + rnd() * 10} ${spec.h * 0.3} l ${-4 + rnd() * 8} ${spec.h * 0.3} l ${6 + rnd() * 8} ${spec.h * 0.32}`;
    const pitX = 320 + rnd() * 560;
    const pitY = y + spec.h * (0.35 + rnd() * 0.3);

    bandsMarkup.push(`
      <g>
        <path d="${path}" fill="#1a120c" opacity=".45" filter="url(#blur8)" transform="translate(6 12)"/>
        <path d="${path}" fill="url(#band${i})" filter="url(#roughStrata)"/>
        <path d="${ridgeShade}" fill="none" stroke="#261910" stroke-width="11" stroke-linecap="round" opacity=".3" filter="url(#blur4)"/>
        <path d="${ridgeLight}" fill="none" stroke="#fff2dc" stroke-width="5" stroke-linecap="round" opacity=".38" filter="url(#blur2)"/>
        <path d="${crack}" fill="none" stroke="#1e140e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/>
        <path d="${crack}" fill="none" stroke="#ffe9ca" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".3" transform="translate(-2 3)"/>
        <ellipse cx="${pitX}" cy="${pitY}" rx="${7 + rnd() * 8}" ry="${3 + rnd() * 3}" fill="#1f150f" opacity=".28"/>
      </g>
    `);

    y += spec.h;
  });

  const body = `
  <defs>
    ${commonDefs({ seed: 55, roughScale: 9, roughFreq: 0.036 })}
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.019" numOctaves="4" seed="8" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.75">
      <stop offset="0" stop-color="#d9ccba"/>
      <stop offset="0.48" stop-color="#b8a894"/>
      <stop offset="1" stop-color="#857766"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="16%" cy="18%" r="66%">
      <stop offset="0" stop-color="#fff2dc" stop-opacity=".7"/>
      <stop offset="0.55" stop-color="#f2dcbd" stop-opacity=".16"/>
      <stop offset="1" stop-color="#f2dcbd" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunWedge" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0" stop-color="#fff3dd" stop-opacity=".42"/>
      <stop offset="0.7" stop-color="#ffe5bd" stop-opacity=".1"/>
      <stop offset="1" stop-color="#ffe5bd" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#988a78"/>
      <stop offset="0.35" stop-color="#7b6e5f"/>
      <stop offset="1" stop-color="#51463b"/>
    </linearGradient>
    <linearGradient id="panelShade" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0" stop-color="#fff2dd" stop-opacity=".2"/>
      <stop offset="0.36" stop-color="#fff2dd" stop-opacity="0"/>
      <stop offset="0.72" stop-color="#120c08" stop-opacity=".15"/>
      <stop offset="1" stop-color="#0e0a07" stop-opacity=".52"/>
    </linearGradient>
    <linearGradient id="sideEdge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7e6a56"/>
      <stop offset="1" stop-color="#3d3025"/>
    </linearGradient>
    <linearGradient id="consoleTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#806349"/>
      <stop offset="0.3" stop-color="#523d2c"/>
      <stop offset="1" stop-color="#2b1f16"/>
    </linearGradient>
    <linearGradient id="consoleLeg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4d3929"/>
      <stop offset="0.5" stop-color="#2e2117"/>
      <stop offset="1" stop-color="#1a110c"/>
    </linearGradient>
    <linearGradient id="vaseGrad" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0" stop-color="#f3e6d2"/>
      <stop offset="0.45" stop-color="#cdb89e"/>
      <stop offset="1" stop-color="#82705d"/>
    </linearGradient>
    <linearGradient id="bowlGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8c6650"/>
      <stop offset="0.5" stop-color="#5f4435"/>
      <stop offset="1" stop-color="#33231b"/>
    </linearGradient>
    <clipPath id="panelClip">
      <path d="M 162 136 L 1040 122 L 1054 1162 L 172 1176 Z"/>
    </clipPath>
    ${bandDefs.join("")}
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#sunGlow)"/>
  <g opacity=".22" filter="url(#blur40)">
    <ellipse cx="1080" cy="330" rx="280" ry="360" fill="#5e5145"/>
    <ellipse cx="860" cy="1260" rx="420" ry="260" fill="#6e6152"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".24" style="mix-blend-mode:soft-light"/>

  <!-- Луч света -->
  <path d="M -80 0 L 470 0 L 200 1050 L -80 860 Z" fill="url(#sunWedge)" filter="url(#blur24)" opacity=".8"/>

  <!-- Пол -->
  <rect x="0" y="1328" width="${W}" height="172" fill="url(#floor)"/>
  <path d="M 0 1328 L 1200 1328" fill="none" stroke="#3b2f25" stroke-width="5" opacity=".5"/>
  <path d="M 0 1334 L 1200 1334" fill="none" stroke="#d5c0a4" stroke-width="2" opacity=".25"/>
  <ellipse cx="640" cy="1404" rx="380" ry="34" fill="#120c08" opacity=".4" filter="url(#blur24)"/>

  <!-- Тень панно на стене -->
  <path d="M 172 132 L 1064 118 L 1080 1176 L 186 1192 Z" fill="#130d09" opacity=".5" filter="url(#blur24)" transform="translate(28 24)"/>
  <!-- Боковая грань панно -->
  <path d="M 1040 122 L 1066 138 L 1080 1166 L 1054 1162 Z" fill="url(#sideEdge)"/>

  <!-- Слоистый рельеф -->
  <g clip-path="url(#panelClip)">
    <rect x="150" y="110" width="920" height="1080" fill="url(#band0)"/>
    ${bandsMarkup.join("")}
    <rect x="150" y="110" width="920" height="1080" fill="url(#panelShade)"/>
    <rect x="150" y="110" width="920" height="1080" filter="url(#grain)" opacity=".4" style="mix-blend-mode:overlay"/>
    <rect x="150" y="110" width="920" height="1080" filter="url(#plaster)" opacity=".32" style="mix-blend-mode:soft-light"/>
    <!-- Солнечное пятно на рельефе -->
    <path d="M 150 180 L 420 180 L 270 1040 L 150 1000 Z" fill="#fff1d8" opacity=".12" filter="url(#blur24)"/>
  </g>
  <!-- Внешний контур панно -->
  <path d="M 162 136 L 1040 122 L 1054 1162 L 172 1176 Z" fill="none" stroke="#2b1f17" stroke-width="3" opacity=".26"/>

  <!-- Консоль -->
  <g>
    <ellipse cx="620" cy="1452" rx="420" ry="26" fill="#100b08" opacity=".42" filter="url(#blur14)"/>
    <rect x="278" y="1250" width="42" height="202" fill="url(#consoleLeg)"/>
    <rect x="884" y="1250" width="42" height="202" fill="url(#consoleLeg)"/>
    <rect x="234" y="1214" width="736" height="40" fill="url(#consoleTop)"/>
    <rect x="234" y="1214" width="736" height="5" fill="#d5af82" opacity=".46"/>
    <rect x="234" y="1250" width="736" height="8" fill="#160f0a" opacity=".38" filter="url(#blur2)"/>
    <path d="M 250 1232 C 420 1226 700 1238 950 1230" fill="none" stroke="#8f6c4d" stroke-width="2" opacity=".32"/>
  </g>

  <!-- Ваза с ветвью слева -->
  <g>
    <ellipse cx="386" cy="1140" rx="160" ry="180" fill="#ffd8a4" opacity=".2" filter="url(#blur40)"/>
    <g opacity=".3" filter="url(#blur14)" transform="translate(48 22)">
      <path d="M 312 1214 C 286 1170 294 1118 322 1078 C 338 1054 340 1026 332 992 L 392 992 C 384 1026 386 1054 402 1078 C 430 1118 436 1170 412 1214 Z" fill="#110b08"/>
      <path d="M 360 994 C 346 916 312 852 258 798 M 364 994 C 376 892 410 828 468 764" fill="none" stroke="#110b08" stroke-width="11" stroke-linecap="round"/>
    </g>
    <g fill="none" stroke="#514537" stroke-width="4.2" stroke-linecap="round">
      <path d="M 360 994 C 346 916 312 852 258 798"/>
      <path d="M 364 994 C 376 892 410 828 468 764"/>
      <path d="M 362 996 C 384 930 420 892 462 874"/>
    </g>
    <g>
      <ellipse cx="260" cy="800" rx="21" ry="7.5" fill="#62684f" transform="rotate(-42 260 800)"/>
      <ellipse cx="294" cy="840" rx="19" ry="7" fill="#7c7c60" transform="rotate(36 294 840)"/>
      <ellipse cx="466" cy="768" rx="21" ry="7.5" fill="#6c6e54" transform="rotate(-56 466 768)"/>
      <ellipse cx="432" cy="812" rx="19" ry="7" fill="#878468" transform="rotate(30 432 812)"/>
      <ellipse cx="458" cy="876" rx="20" ry="7" fill="#73755a" transform="rotate(12 458 876)"/>
    </g>
    <path d="M 312 1214 C 286 1170 294 1118 322 1078 C 338 1054 340 1026 332 992 L 392 992 C 384 1026 386 1054 402 1078 C 430 1118 436 1170 412 1214 Z" fill="url(#vaseGrad)" filter="url(#roughFine)"/>
    <ellipse cx="362" cy="993" rx="30" ry="8.5" fill="#6a5a49"/>
    <ellipse cx="362" cy="992" rx="22" ry="5.5" fill="#31271f"/>
    <path d="M 324 1090 C 312 1128 318 1170 334 1198" fill="none" stroke="#fff5e4" stroke-width="8" stroke-linecap="round" opacity=".44" filter="url(#blur4)"/>
  </g>

  <!-- Небольшая чаша и каменный объект справа -->
  <g>
    <ellipse cx="834" cy="1216" rx="96" ry="12" fill="#120c08" opacity=".34" filter="url(#blur8)"/>
    <path d="M 766 1180 C 776 1204 798 1214 834 1214 C 870 1214 892 1204 902 1180 C 870 1188 798 1188 766 1180 Z" fill="url(#bowlGrad)"/>
    <ellipse cx="834" cy="1180" rx="68" ry="11" fill="#94705a"/>
    <ellipse cx="834" cy="1181" rx="57" ry="7.5" fill="#3b2a21"/>
    <path d="M 780 1188 C 794 1200 810 1205 826 1207" fill="none" stroke="#d8b08b" stroke-width="4" stroke-linecap="round" opacity=".38" filter="url(#blur2)"/>
    <!-- Каменный объект -->
    <g>
      <ellipse cx="676" cy="1216" rx="42" ry="9" fill="#120c08" opacity=".32" filter="url(#blur4)"/>
      <path d="M 636 1214 C 632 1192 644 1172 664 1162 C 654 1146 664 1124 688 1116 C 710 1122 720 1144 710 1162 C 728 1172 724 1200 714 1214 Z" fill="url(#vaseGrad)" filter="url(#roughFine)"/>
      <path d="M 662 1182 C 654 1194 656 1206 664 1212" fill="none" stroke="#fff2de" stroke-width="5" stroke-linecap="round" opacity=".4" filter="url(#blur2)"/>
    </g>
  </g>

  <g fill="#ffe9c8">
    <circle cx="250" cy="380" r="2" opacity=".4"/>
    <circle cx="960" cy="520" r="1.7" opacity=".28"/>
    <circle cx="610" cy="470" r="1.5" opacity=".3"/>
    <circle cx="820" cy="1080" r="1.6" opacity=".26"/>
  </g>

  ${vignette(W, H, 0.5)}
  ${grain(W, H, 0.35)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  Вспомогательные функции для растений                               */
/* ------------------------------------------------------------------ */

const bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

const bezAngle = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  const dx =
    3 * u * u * (p1[0] - p0[0]) +
    6 * u * t * (p2[0] - p1[0]) +
    3 * t * t * (p3[0] - p2[0]);
  const dy =
    3 * u * u * (p1[1] - p0[1]) +
    6 * u * t * (p2[1] - p1[1]) +
    3 * t * t * (p3[1] - p2[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

const cubicPath = ([p0, p1, p2, p3]) =>
  `M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`;

// Небольшой продолговатый лист (оливковое дерево, эвкалипт)
const smallLeaf = (x, y, angle, len, wid, fill, vein = "#d6d5b6") => `
  <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})">
    <path d="M 0 0 C ${len * 0.26} ${-wid} ${len * 0.72} ${-wid * 0.86} ${len} 0 C ${len * 0.72} ${wid * 0.86} ${len * 0.26} ${wid} 0 0 Z" fill="${fill}"/>
    <path d="M ${len * 0.08} 0 L ${len * 0.88} 0" fill="none" stroke="${vein}" stroke-width="${Math.max(1, wid * 0.16)}" opacity=".38"/>
    <path d="M ${len * 0.2} ${-wid * 0.42} C ${len * 0.42} ${-wid * 0.86} ${len * 0.68} ${-wid * 0.8} ${len * 0.86} ${-wid * 0.24}" fill="none" stroke="#fff8e4" stroke-width="${Math.max(0.8, wid * 0.12)}" opacity=".2"/>
  </g>
`;

function oliveTree(branches, base, palette) {
  const r = rng(881);
  const stems = branches.map((b) => cubicPath(b));
  const leaves = [];
  branches.forEach((b) => {
    const count = 6 + Math.floor(r() * 3);
    for (let k = 0; k < count; k++) {
      const t = 0.28 + (k / count) * 0.68 + (r() - 0.5) * 0.04;
      const [x, y] = bez(...b, Math.min(0.99, t));
      const tangent = bezAngle(...b, Math.min(0.99, t));
      const side = k % 2 === 0 ? 1 : -1;
      const angle = tangent + side * (32 + r() * 26) + (r() - 0.5) * 14;
      const scale = (0.95 - t * 0.28) * (0.85 + r() * 0.3);
      const len = (38 + r() * 16) * scale;
      const wid = (9.5 + r() * 3.5) * scale;
      const fill = palette[Math.floor(r() * palette.length)];
      leaves.push(smallLeaf(x, y, angle, len, wid, fill));
    }
    const tip = b[3];
    const tipAngle = bezAngle(...b, 1);
    leaves.push(
      smallLeaf(tip[0], tip[1], tipAngle + (r() - 0.5) * 16, 35 + r() * 12, 9 + r() * 2.5, palette[Math.floor(r() * palette.length)]),
    );
  });
  return `
    <g>
      ${stems
        .map(
          (d, i) =>
            `<path d="${d}" fill="none" stroke="#4f4638" stroke-width="${5.2 - (i % 3) * 0.7}" stroke-linecap="round"/>`,
        )
        .join("")}
      ${leaves.join("")}
    </g>
  `;
}

// Крупный лист «алоказии» для кашпо «Грот»
function bigLeaf({ base, angle, len, wid, grad, vein = "#d7dcb8", flip = 1, opacity = 1 }) {
  const L = len;
  const Wd = wid;
  const s = flip;
  return `
  <g transform="translate(${base[0]} ${base[1]}) rotate(${angle}) scale(1 ${s})" opacity="${opacity}">
    <path d="M 0 0
             C ${L * 0.08} ${-Wd * 0.5} ${L * 0.26} ${-Wd * 0.96} ${L * 0.5} ${-Wd * 0.92}
             C ${L * 0.64} ${-Wd * 1.06} ${L * 0.76} ${-Wd * 0.82} ${L * 0.84} ${-Wd * 0.42}
             C ${L * 0.92} ${-Wd * 0.2} ${L * 0.98} ${-Wd * 0.08} ${L} 0
             C ${L * 0.98} ${Wd * 0.08} ${L * 0.92} ${Wd * 0.2} ${L * 0.84} ${Wd * 0.42}
             C ${L * 0.76} ${Wd * 0.82} ${L * 0.64} ${Wd * 1.06} ${L * 0.5} ${Wd * 0.92}
             C ${L * 0.26} ${Wd * 0.96} ${L * 0.08} ${Wd * 0.5} 0 0 Z" fill="url(#${grad})"/>
    <!-- Световой блик по верхнему краю -->
    <path d="M ${L * 0.14} ${-Wd * 0.42} C ${L * 0.3} ${-Wd * 0.84} ${L * 0.48} ${-Wd * 0.86} ${L * 0.62} ${-Wd * 0.84}" fill="none" stroke="#f0efcf" stroke-width="${Math.max(3, Wd * 0.028)}" stroke-linecap="round" opacity=".22" filter="url(#blur2)"/>
    <!-- Тень по нижнему краю -->
    <path d="M ${L * 0.16} ${Wd * 0.44} C ${L * 0.34} ${Wd * 0.82} ${L * 0.56} ${Wd * 0.86} ${L * 0.76} ${Wd * 0.58}" fill="none" stroke="#0f1a12" stroke-width="${Math.max(4, Wd * 0.035)}" stroke-linecap="round" opacity=".28" filter="url(#blur4)"/>
    <!-- Центральная жилка -->
    <path d="M ${L * 0.03} 0 C ${L * 0.35} ${-Wd * 0.035} ${L * 0.68} ${Wd * 0.02} ${L * 0.96} 0" fill="none" stroke="${vein}" stroke-width="${Math.max(3, Wd * 0.022)}" stroke-linecap="round" opacity=".46"/>
    <!-- Боковые жилки -->
    <g fill="none" stroke="${vein}" stroke-width="${Math.max(1.8, Wd * 0.011)}" stroke-linecap="round" opacity=".3">
      <path d="M ${L * 0.22} 0 C ${L * 0.28} ${-Wd * 0.28} ${L * 0.36} ${-Wd * 0.55} ${L * 0.46} ${-Wd * 0.78}"/>
      <path d="M ${L * 0.4} 0 C ${L * 0.46} ${-Wd * 0.3} ${L * 0.54} ${-Wd * 0.52} ${L * 0.62} ${-Wd * 0.72}"/>
      <path d="M ${L * 0.58} 0 C ${L * 0.64} ${-Wd * 0.24} ${L * 0.7} ${-Wd * 0.42} ${L * 0.76} ${-Wd * 0.52}"/>
      <path d="M ${L * 0.24} 0 C ${L * 0.3} ${Wd * 0.28} ${L * 0.38} ${Wd * 0.54} ${L * 0.48} ${Wd * 0.76}"/>
      <path d="M ${L * 0.42} 0 C ${L * 0.48} ${Wd * 0.3} ${L * 0.56} ${Wd * 0.52} ${L * 0.64} ${Wd * 0.68}"/>
      <path d="M ${L * 0.6} 0 C ${L * 0.66} ${Wd * 0.22} ${L * 0.72} ${Wd * 0.38} ${L * 0.78} ${Wd * 0.46}"/>
    </g>
  </g>
  `;
}

/* ------------------------------------------------------------------ */
/*  06. «Опора» — высокий подвазонник из пенопласта под камень         */
/* ------------------------------------------------------------------ */

function opora() {
  const W = 1200;
  const H = 1500;
  const floorY = 1234;

  // пять полноценных ветвей (четыре точки в каждой)
  const branchCurves = [
    [[598, 608], [590, 512], [556, 440], [496, 360]],
    [[602, 608], [612, 500], [630, 416], [676, 318]],
    [[600, 606], [574, 520], [526, 462], [448, 392]],
    [[604, 606], [638, 522], [694, 470], [776, 398]],
    [[600, 606], [634, 548], [692, 518], [778, 488]],
    [[598, 606], [564, 546], [510, 518], [430, 516]],
  ];

  const leafPalette = ["#5b654c", "#6f7758", "#838767", "#4e5944", "#959774", "#687158"];
  const plant = oliveTree(branchCurves, [600, 608], leafPalette);

  const body = `
  <defs>
    ${commonDefs({ seed: 66, roughScale: 10, roughFreq: 0.034 })}
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="4" seed="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.7">
      <stop offset="0" stop-color="#efe5d5"/>
      <stop offset="0.42" stop-color="#d4c4ae"/>
      <stop offset="0.8" stop-color="#ae9c86"/>
      <stop offset="1" stop-color="#8d7c68"/>
    </linearGradient>
    <radialGradient id="wallSun" cx="16%" cy="14%" r="68%">
      <stop offset="0" stop-color="#fff7e8" stop-opacity=".86"/>
      <stop offset="0.5" stop-color="#f5e2c4" stop-opacity=".22"/>
      <stop offset="1" stop-color="#f5e2c4" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunWedge" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#fff8e9" stop-opacity=".62"/>
      <stop offset="0.6" stop-color="#ffe8c4" stop-opacity=".2"/>
      <stop offset="1" stop-color="#ffe8c4" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b7a690"/>
      <stop offset="0.3" stop-color="#9b8a76"/>
      <stop offset="1" stop-color="#6f6051"/>
    </linearGradient>
    <linearGradient id="pedestal" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0" stop-color="#f5ebdc"/>
      <stop offset="0.28" stop-color="#e0cfb8"/>
      <stop offset="0.62" stop-color="#b7a188"/>
      <stop offset="0.88" stop-color="#87735e"/>
      <stop offset="1" stop-color="#6d5b49"/>
    </linearGradient>
    <linearGradient id="pedestalTop" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0" stop-color="#f7eee0"/>
      <stop offset="0.55" stop-color="#d9c8b0"/>
      <stop offset="1" stop-color="#a59077"/>
    </linearGradient>
    <linearGradient id="potGrad" x1="0" y1="0" x2="1" y2="0.1">
      <stop offset="0" stop-color="#d59976"/>
      <stop offset="0.45" stop-color="#b07455"/>
      <stop offset="1" stop-color="#70432f"/>
    </linearGradient>
    <linearGradient id="potInner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3d2a20"/>
      <stop offset="1" stop-color="#6d4c3a"/>
    </linearGradient>
    <radialGradient id="warmAir" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff3dc" stop-opacity=".55"/>
      <stop offset="1" stop-color="#fff3dc" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="pedestalClip">
      <path d="M 430 748 C 430 912 460 1106 482 1214 C 514 1242 686 1242 718 1214 C 740 1106 770 912 770 748 Z"/>
    </clipPath>
  </defs>

  <!-- Стена и пол -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#wallSun)"/>
  <g opacity=".22" filter="url(#blur40)">
    <ellipse cx="1030" cy="360" rx="300" ry="420" fill="#877662"/>
    <ellipse cx="960" cy="1080" rx="380" ry="300" fill="#8f7e6b"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".24" style="mix-blend-mode:soft-light"/>
  <path d="M -80 0 L 470 0 L 230 1240 L -80 1040 Z" fill="url(#sunWedge)" filter="url(#blur24)" opacity=".9"/>
  <!-- Тёплый воздух вокруг растения -->
  <ellipse cx="610" cy="500" rx="430" ry="330" fill="url(#warmAir)"/>

  <!-- Тень растения на стене -->
  <g opacity=".2" filter="url(#blur8)" transform="translate(42 26)">
    ${oliveTree(branchCurves, [600, 608], ["#3b3429"])}
  </g>

  <!-- Пол -->
  <rect x="0" y="${floorY}" width="${W}" height="${H - floorY}" fill="url(#floor)"/>
  <path d="M 0 ${floorY} L ${W} ${floorY}" fill="none" stroke="#6c5b49" stroke-width="4" opacity=".5"/>
  <path d="M 0 ${floorY + 6} L ${W} ${floorY + 6}" fill="none" stroke="#f3e3cb" stroke-width="2" opacity=".35"/>

  <!-- Тени на полу -->
  <ellipse cx="664" cy="${floorY + 8}" rx="300" ry="44" fill="#2a1f17" opacity=".4" filter="url(#blur24)"/>
  <path d="M 480 1224 C 620 1220 760 1240 890 1308 C 960 1340 1030 1380 1100 1460 L 720 1470 C 680 1380 580 1280 480 1224 Z" fill="#2a1f17" opacity=".26" filter="url(#blur24)"/>
  <ellipse cx="600" cy="1224" rx="140" ry="18" fill="#1d140f" opacity=".45" filter="url(#blur8)"/>

  <!-- Подвазонник -->
  <g>
    <path d="M 430 748 C 430 912 460 1106 482 1214 C 514 1242 686 1242 718 1214 C 740 1106 770 912 770 748 Z" fill="url(#pedestal)" filter="url(#rough)"/>
    <g clip-path="url(#pedestalClip)">
      <!-- Светлая грань слева -->
      <path d="M 432 756 L 500 752 L 512 1016 L 536 1226 L 490 1216 C 466 1096 438 914 432 756 Z" fill="#fff6e8" opacity=".3" filter="url(#blur4)"/>
      <!-- Тёмная грань справа -->
      <path d="M 706 752 L 768 756 L 736 1088 L 712 1224 L 674 1120 Z" fill="#261b13" opacity=".32" filter="url(#blur8)"/>
      <!-- Центральная грань -->
      <path d="M 506 754 L 604 744 L 618 1120 L 598 1236 L 536 1228 Z" fill="#fff0de" opacity=".14"/>
      <path d="M 604 744 L 706 752 L 676 1120 L 598 1236 Z" fill="#3b2b20" opacity=".12"/>
      <!-- Рубленые грани и сколы -->
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 512 766 L 524 950 L 510 1100 L 528 1210" stroke="#fff7ea" stroke-width="7" opacity=".34" filter="url(#blur2)"/>
        <path d="M 606 752 L 598 934 L 616 1084 L 604 1224" stroke="#33241a" stroke-width="8" opacity=".26" filter="url(#blur4)"/>
        <path d="M 706 770 L 684 946 L 700 1098 L 678 1210" stroke="#2d2018" stroke-width="6" opacity=".28" filter="url(#blur2)"/>
        <path d="M 470 890 L 540 916 L 612 894 L 686 924 L 738 906" stroke="#3f2e22" stroke-width="3" opacity=".24"/>
        <path d="M 462 1080 L 552 1062 L 620 1082 L 700 1066" stroke="#fff5e5" stroke-width="4" opacity=".25"/>
        <path d="M 534 968 L 560 1010 L 548 1056 L 566 1110" stroke="#2b1e16" stroke-width="3.4" opacity=".32"/>
        <path d="M 664 832 L 642 884 L 658 930 L 640 962" stroke="#2b1e16" stroke-width="2.8" opacity=".28"/>
        <path d="M 496 1158 L 536 1174 L 574 1162" stroke="#2b1e16" stroke-width="3" opacity=".24"/>
      </g>
      <ellipse cx="556" cy="842" rx="16" ry="7" fill="#3d2d21" opacity=".22"/>
      <ellipse cx="664" cy="1172" rx="11" ry="16" fill="#2d2018" opacity=".2"/>
      <ellipse cx="622" cy="1002" rx="8" ry="18" fill="#3d2d21" opacity=".18"/>
      <path d="M 460 760 C 486 760 510 774 520 800" fill="none" stroke="#2f2219" stroke-width="4" opacity=".2" filter="url(#blur2)"/>
      <rect x="420" y="730" width="360" height="520" filter="url(#grain)" opacity=".45" style="mix-blend-mode:overlay"/>
      <rect x="420" y="730" width="360" height="520" filter="url(#plaster)" opacity=".36" style="mix-blend-mode:soft-light"/>
    </g>

    <!-- Верхняя грань и углубление -->
    <ellipse cx="600" cy="748" rx="172" ry="37" fill="url(#pedestalTop)" filter="url(#roughFine)"/>
    <ellipse cx="600" cy="751" rx="138" ry="26" fill="url(#potInner)"/>
    <ellipse cx="600" cy="746" rx="142" ry="27" fill="none" stroke="#fff2df" stroke-width="4" opacity=".45"/>

    <!-- Горшок внутри -->
    <g>
      <path d="M 506 610 C 516 656 532 702 548 744 C 566 760 634 760 652 744 C 668 702 684 656 694 610 Z" fill="url(#potGrad)" filter="url(#roughFine)"/>
      <path d="M 524 624 C 532 670 546 708 558 740" fill="none" stroke="#f6c5a4" stroke-width="8" stroke-linecap="round" opacity=".3" filter="url(#blur4)"/>
      <ellipse cx="600" cy="608" rx="98" ry="22" fill="url(#potGrad)"/>
      <ellipse cx="600" cy="607" rx="82" ry="16" fill="url(#potInner)"/>
      <ellipse cx="600" cy="602" rx="99" ry="22" fill="none" stroke="#ffd9ba" stroke-width="3" opacity=".36"/>
    </g>
  </g>

  <!-- Растение -->
  ${plant}

  <!-- Несколько опавших листьев на полу -->
  <g>
    <ellipse cx="342" cy="1322" rx="42" ry="7" fill="#2c2119" opacity=".2" filter="url(#blur4)" transform="rotate(-12 342 1322)"/>
    ${smallLeaf(306, 1318, -16, 42, 10, "#8e8b6a")}
    ${smallLeaf(886, 1368, 24, 38, 9, "#777a5e")}
  </g>

  ${vignette(W, H, 0.36)}
  ${grain(W, H, 0.33)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  07. «Грот» — низкое кашпо-валун с крупными листьями                 */
/* ------------------------------------------------------------------ */

function grot() {
  const W = 1200;
  const H = 1200;
  const floorY = 958;

  const leafSpecs = [
    // дальние листья
    { base: [560, 590], angle: -148, len: 235, wid: 185, grad: "leafDark", flip: 1 },
    { base: [648, 566], angle: -34, len: 255, wid: 200, grad: "leafDark", flip: -1 },
    // основной высокий лист
    { base: [586, 560], angle: -97, len: 430, wid: 318, grad: "leafMid", flip: 1 },
    { base: [520, 560], angle: -124, len: 355, wid: 280, grad: "leafDeep", flip: -1 },
    { base: [634, 556], angle: -66, len: 368, wid: 286, grad: "leafLight", flip: 1 },
    // боковые
    { base: [486, 640], angle: 168, len: 318, wid: 250, grad: "leafMid", flip: -1 },
    { base: [706, 610], angle: 2, len: 310, wid: 246, grad: "leafDeep", flip: 1 },
    { base: [694, 668], angle: 34, len: 262, wid: 214, grad: "leafLight", flip: -1 },
    // передние, у самой кромки
    { base: [500, 704], angle: 146, len: 222, wid: 186, grad: "leafOlive", flip: 1 },
    { base: [668, 710], angle: 46, len: 210, wid: 178, grad: "leafOlive", flip: -1 },
  ];

  const stems = [
    ["M 600 756 C 584 690 560 620 540 560", "#43553b", 9],
    ["M 602 756 C 618 684 644 612 676 554", "#4b5d40", 9],
    ["M 600 754 C 606 660 610 560 620 520", "#4a5b40", 8],
    ["M 598 756 C 560 704 506 678 466 660", "#3e5037", 8],
    ["M 604 756 C 650 708 706 678 746 656", "#40523a", 8],
    ["M 600 758 C 564 736 512 724 470 724", "#3b4c35", 7],
    ["M 606 758 C 652 738 704 724 754 720", "#43543b", 7],
  ];

  const plantMarkup = (mono) => {
    const leaves = (indices) =>
      indices
        .map((i) => {
          const spec = leafSpecs[i];
          return bigLeaf({
            ...spec,
            grad: mono ? "leafMono" : spec.grad,
            vein: mono ? "#2f2a22" : "#d7dcb8",
          });
        })
        .join("");
    return `
      <g>
        ${leaves([0, 1])}
        ${stems
          .map(
            ([d, col, w]) =>
              `<path d="${d}" fill="none" stroke="${mono ? "#3f382e" : col}" stroke-width="${w}" stroke-linecap="round"/>`,
          )
          .join("")}
        ${leaves([2, 3, 4, 5, 6])}
        ${leaves([7, 8, 9])}
      </g>
    `;
  };

  const body = `
  <defs>
    ${commonDefs({ seed: 77, roughScale: 14, roughFreq: 0.028 })}
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.019" numOctaves="4" seed="5" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.75">
      <stop offset="0" stop-color="#ddcfbb"/>
      <stop offset="0.46" stop-color="#c0af98"/>
      <stop offset="0.82" stop-color="#978573"/>
      <stop offset="1" stop-color="#7c6c5d"/>
    </linearGradient>
    <radialGradient id="wallSun" cx="18%" cy="16%" r="68%">
      <stop offset="0" stop-color="#fff4e0" stop-opacity=".8"/>
      <stop offset="0.55" stop-color="#f1dcbc" stop-opacity=".2"/>
      <stop offset="1" stop-color="#f1dcbc" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunWedge" x1="0" y1="0" x2="0.75" y2="1">
      <stop offset="0" stop-color="#fff6e5" stop-opacity=".58"/>
      <stop offset="0.62" stop-color="#ffe7c2" stop-opacity=".18"/>
      <stop offset="1" stop-color="#ffe7c2" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b4a18a"/>
      <stop offset="0.36" stop-color="#94826e"/>
      <stop offset="1" stop-color="#665749"/>
    </linearGradient>
    <linearGradient id="boulder" x1="0" y1="0" x2="1" y2="0.22">
      <stop offset="0" stop-color="#eadbc5"/>
      <stop offset="0.28" stop-color="#cdb9a0"/>
      <stop offset="0.62" stop-color="#a48f78"/>
      <stop offset="0.86" stop-color="#776553"/>
      <stop offset="1" stop-color="#5a4a3c"/>
    </linearGradient>
    <linearGradient id="rimTop" x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0" stop-color="#f2e6d3"/>
      <stop offset="0.55" stop-color="#cbb79e"/>
      <stop offset="1" stop-color="#8e7a66"/>
    </linearGradient>
    <radialGradient id="hollow" cx="50%" cy="40%" r="65%">
      <stop offset="0" stop-color="#3e3026"/>
      <stop offset="0.55" stop-color="#2a2019"/>
      <stop offset="1" stop-color="#15100c"/>
    </radialGradient>
    <radialGradient id="warmAir" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff0d6" stop-opacity=".45"/>
      <stop offset="1" stop-color="#fff0d6" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="leafDeep" x1="0" y1="0" x2="0.9" y2="0.4">
      <stop offset="0" stop-color="#71875d"/>
      <stop offset="0.38" stop-color="#4f6845"/>
      <stop offset="0.8" stop-color="#344b33"/>
      <stop offset="1" stop-color="#243725"/>
    </linearGradient>
    <linearGradient id="leafMid" x1="0" y1="0" x2="0.9" y2="0.4">
      <stop offset="0" stop-color="#8ea274"/>
      <stop offset="0.36" stop-color="#637c52"/>
      <stop offset="0.78" stop-color="#415b3d"/>
      <stop offset="1" stop-color="#2c422d"/>
    </linearGradient>
    <linearGradient id="leafLight" x1="0" y1="0" x2="0.9" y2="0.4">
      <stop offset="0" stop-color="#a9b98a"/>
      <stop offset="0.34" stop-color="#7a9164"/>
      <stop offset="0.76" stop-color="#526d49"/>
      <stop offset="1" stop-color="#364d35"/>
    </linearGradient>
    <linearGradient id="leafDark" x1="0" y1="0" x2="0.9" y2="0.4">
      <stop offset="0" stop-color="#5e7552"/>
      <stop offset="0.42" stop-color="#41593c"/>
      <stop offset="0.82" stop-color="#2c412d"/>
      <stop offset="1" stop-color="#1d2e21"/>
    </linearGradient>
    <linearGradient id="leafOlive" x1="0" y1="0" x2="0.9" y2="0.4">
      <stop offset="0" stop-color="#a2ad7e"/>
      <stop offset="0.4" stop-color="#7c8b5f"/>
      <stop offset="0.82" stop-color="#596c48"/>
      <stop offset="1" stop-color="#3c4f35"/>
    </linearGradient>
    <linearGradient id="leafMono" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0" stop-color="#433b31"/>
      <stop offset="1" stop-color="#2e2821"/>
    </linearGradient>
    <clipPath id="boulderClip">
      <path d="M 268 770 C 284 712 356 676 440 662 C 502 648 560 656 600 654 C 672 650 762 664 828 692 C 892 710 932 746 938 794 C 944 854 900 944 824 988 C 760 1022 680 1030 600 1028 C 512 1028 420 1016 350 978 C 286 940 256 852 268 770 Z"/>
    </clipPath>
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#wallSun)"/>
  <g opacity=".22" filter="url(#blur40)">
    <ellipse cx="1010" cy="300" rx="280" ry="340" fill="#776758"/>
    <ellipse cx="900" cy="900" rx="360" ry="240" fill="#7e6d5c"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".24" style="mix-blend-mode:soft-light"/>
  <path d="M -80 0 L 420 0 L 180 980 L -80 800 Z" fill="url(#sunWedge)" filter="url(#blur24)" opacity=".85"/>
  <ellipse cx="600" cy="470" rx="460" ry="360" fill="url(#warmAir)"/>

  <!-- Тень растения на стене -->
  <g opacity=".17" filter="url(#blur8)" transform="translate(44 26)">
    ${plantMarkup(true)}
  </g>

  <!-- Пол -->
  <rect x="0" y="${floorY}" width="${W}" height="${H - floorY}" fill="url(#floor)"/>
  <path d="M 0 ${floorY} L ${W} ${floorY}" fill="none" stroke="#6b5b4b" stroke-width="4" opacity=".5"/>
  <path d="M 0 ${floorY + 6} L ${W} ${floorY + 6}" fill="none" stroke="#f0e0c8" stroke-width="2" opacity=".3"/>

  <!-- Тени на полу -->
  <ellipse cx="650" cy="1018" rx="360" ry="46" fill="#261c15" opacity=".42" filter="url(#blur24)"/>
  <ellipse cx="604" cy="1026" rx="240" ry="22" fill="#1c140e" opacity=".46" filter="url(#blur8)"/>
  <path d="M 760 1004 C 880 1012 990 1052 1080 1140 L 860 1160 C 850 1080 820 1034 760 1004 Z" fill="#251b14" opacity=".25" filter="url(#blur24)"/>

  <!-- Кашпо-валун -->
  <g>
    <!-- Внешняя форма -->
    <path d="M 268 770 C 284 712 356 676 440 662 C 502 648 560 656 600 654 C 672 650 762 664 828 692 C 892 710 932 746 938 794 C 944 854 900 944 824 988 C 760 1022 680 1030 600 1028 C 512 1028 420 1016 350 978 C 286 940 256 852 268 770 Z" fill="url(#boulder)" filter="url(#rough)"/>
    <g clip-path="url(#boulderClip)">
      <!-- Светлая левая сторона -->
      <path d="M 270 772 C 290 718 360 680 448 666 L 430 800 L 470 940 L 470 1040 L 300 1000 Z" fill="#fff4e3" opacity=".22" filter="url(#blur8)"/>
      <!-- Тёмная правая сторона -->
      <path d="M 856 694 C 916 730 944 780 936 840 L 930 920 L 850 1020 L 720 1040 L 760 900 L 770 744 Z" fill="#231811" opacity=".32" filter="url(#blur8)"/>
      <!-- Грани и рельеф -->
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 330 886 L 410 846 L 478 884 L 560 852 L 644 890 L 724 850 L 812 884 L 886 846" stroke="#3f2e22" stroke-width="4" opacity=".28"/>
        <path d="M 330 878 L 410 838 L 478 876 L 560 844 L 644 882 L 724 842 L 812 876 L 886 838" stroke="#fff2dd" stroke-width="3" opacity=".26"/>
        <path d="M 318 806 C 360 770 420 752 468 760" stroke="#fff6e8" stroke-width="6" opacity=".34" filter="url(#blur4)"/>
        <path d="M 760 742 C 820 762 876 806 900 858" stroke="#32241a" stroke-width="10" opacity=".3" filter="url(#blur8)"/>
        <path d="M 424 914 L 404 956 L 432 1000" stroke="#2a1d16" stroke-width="4.2" opacity=".4"/>
        <path d="M 730 918 L 756 954 L 736 996 L 752 1020" stroke="#241811" stroke-width="4.2" opacity=".42"/>
        <path d="M 560 974 L 584 996 L 578 1026" stroke="#261a13" stroke-width="3.4" opacity=".34"/>
        <path d="M 520 790 L 548 808 L 540 840" stroke="#33241b" stroke-width="3" opacity=".3"/>
        <path d="M 636 926 L 662 908 L 684 932" stroke="#fff2dd" stroke-width="4" opacity=".22"/>
      </g>
      <!-- Порозность камня -->
      <g fill="#2b1e16">
        <ellipse cx="386" cy="846" rx="9" ry="5" opacity=".32"/>
        <ellipse cx="458" cy="942" rx="12" ry="6" opacity=".28"/>
        <ellipse cx="580" cy="880" rx="8" ry="4" opacity=".28"/>
        <ellipse cx="642" cy="958" rx="11" ry="5" opacity=".3"/>
        <ellipse cx="780" cy="904" rx="13" ry="6" opacity=".34"/>
        <ellipse cx="836" cy="812" rx="8" ry="4" opacity=".3"/>
        <ellipse cx="528" cy="998" rx="7" ry="4" opacity=".3"/>
        <ellipse cx="712" cy="790" rx="6" ry="4" opacity=".25"/>
        <ellipse cx="340" cy="914" rx="6" ry="3.5" opacity=".26"/>
        <ellipse cx="868" cy="916" rx="9" ry="5" opacity=".34"/>
      </g>
      <!-- Мох и лишайник -->
      <g opacity=".32" filter="url(#roughFine)">
        <ellipse cx="392" cy="962" rx="54" ry="18" fill="#7d7d58" transform="rotate(-14 392 962)"/>
        <ellipse cx="810" cy="938" rx="46" ry="16" fill="#6d7152" transform="rotate(18 810 938)"/>
        <ellipse cx="334" cy="824" rx="28" ry="16" fill="#8c8965" transform="rotate(34 334 824)"/>
      </g>
      <rect x="250" y="640" width="710" height="410" filter="url(#grain)" opacity=".45" style="mix-blend-mode:overlay"/>
      <rect x="250" y="640" width="710" height="410" filter="url(#plaster)" opacity=".36" style="mix-blend-mode:soft-light"/>
    </g>

    <!-- Верхний срез и углубление -->
    <ellipse cx="600" cy="726" rx="322" ry="86" fill="url(#rimTop)" filter="url(#roughFine)"/>
    <ellipse cx="600" cy="728" rx="286" ry="68" fill="url(#hollow)"/>
    <ellipse cx="600" cy="722" rx="290" ry="70" fill="none" stroke="#fff0da" stroke-width="5" opacity=".4"/>
    <path d="M 318 744 C 380 790 488 812 600 814 C 716 816 824 792 886 746" fill="none" stroke="#2a1d15" stroke-width="8" opacity=".28" filter="url(#blur8)"/>
    <!-- Земля и мелкие камешки внутри -->
    <ellipse cx="600" cy="756" rx="250" ry="44" fill="#33251c"/>
    <g fill="#6e5a47" opacity=".65">
      <ellipse cx="444" cy="760" rx="18" ry="8"/>
      <ellipse cx="520" cy="780" rx="13" ry="6"/>
      <ellipse cx="690" cy="776" rx="16" ry="7"/>
      <ellipse cx="756" cy="756" rx="11" ry="5"/>
    </g>
  </g>

  <!-- Растение -->
  ${plantMarkup(false)}

  <!-- Опавший лист на полу -->
  <g>
    <ellipse cx="262" cy="1104" rx="66" ry="11" fill="#271d15" opacity=".22" filter="url(#blur8)" transform="rotate(-9 262 1104)"/>
    ${bigLeaf({ base: [190, 1112], angle: -10, len: 150, wid: 110, grad: "leafOlive", flip: -1, opacity: 0.96 })}
  </g>

  ${vignette(W, H, 0.4)}
  ${grain(W, H, 0.34)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  Приёмы для живописи                                                */
/* ------------------------------------------------------------------ */

const paintStroke = ({
  d,
  color,
  w,
  hi = "#fff3df",
  lo = "#1c120d",
  hiOp = 0.36,
  loOp = 0.34,
  hiW = 0.24,
  loW = 0.3,
  filter = "paintEdge",
}) => `
  <path d="${d}" fill="none" stroke="${lo}" stroke-width="${w * loW}" stroke-linecap="round" stroke-linejoin="round" opacity="${loOp}" filter="url(#blur4)" transform="translate(7 10)"/>
  <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${filter})"/>
  <path d="${d}" fill="none" stroke="${hi}" stroke-width="${Math.max(2, w * hiW)}" stroke-linecap="round" stroke-linejoin="round" opacity="${hiOp}" filter="url(#blur2)" transform="translate(${-w * 0.08} ${-w * 0.14})"/>
  <path d="${d}" fill="none" stroke="${lo}" stroke-width="${Math.max(1.4, w * 0.055)}" stroke-linecap="round" stroke-linejoin="round" opacity="${loOp * 1.1}" filter="url(#blur2)" transform="translate(${w * 0.05} ${w * 0.12})"/>
`;

const paintDab = (x, y, angle, len, wid, color, hiOp = 0.34, loOp = 0.26) => `
  <g transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M ${-len / 2} 0 C ${-len * 0.2} ${-wid * 0.62} ${len * 0.28} ${-wid * 0.58} ${len / 2} ${-wid * 0.06} C ${len * 0.42} ${wid * 0.44} ${-len * 0.08} ${wid * 0.6} ${-len / 2} ${wid * 0.12} Z" fill="${color}" filter="url(#paintEdge)"/>
    <path d="M ${-len * 0.34} ${-wid * 0.12} C ${-len * 0.08} ${-wid * 0.36} ${len * 0.18} ${-wid * 0.34} ${len * 0.38} ${-wid * 0.14}" fill="none" stroke="#fff4e4" stroke-width="${Math.max(2, wid * 0.13)}" stroke-linecap="round" opacity="${hiOp}" filter="url(#blur2)"/>
    <path d="M ${-len * 0.3} ${wid * 0.2} C ${-len * 0.04} ${wid * 0.4} ${len * 0.22} ${wid * 0.3} ${len * 0.42} ${wid * 0.05}" fill="none" stroke="#1a110c" stroke-width="${Math.max(2, wid * 0.11)}" stroke-linecap="round" opacity="${loOp}" filter="url(#blur2)"/>
  </g>
`;

function paintingDefs() {
  return `
    <filter id="plaster" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="4" seed="12" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="none"/>
      <path d="M 0 1.5 H 6 M 0 4.5 H 6" stroke="#3a2c20" stroke-width="0.7" opacity=".3"/>
      <path d="M 1.5 0 V 6 M 4.5 0 V 6" stroke="#fff8ec" stroke-width="0.7" opacity=".28"/>
    </pattern>
  `;
}

/* ------------------------------------------------------------------ */
/*  08. «Слои тишины» — абстрактная живопись, тёплая гамма              */
/* ------------------------------------------------------------------ */

function sloiTishiny() {
  const W = 1200;
  const H = 1500;
  const CX = 168;
  const CY = 178;
  const CW = 864;
  const CH = 1144;

  const strokes = [
    // Крупные подмалёвки
    `<path d="M -30 40 C 130 4 350 12 496 86 C 606 142 596 262 486 318 C 372 376 176 350 -30 300 Z" fill="#f0e8da" filter="url(#paintEdge)"/>`,
    `<path d="M 438 20 C 600 6 840 42 896 172 C 922 294 786 384 618 364 C 486 348 420 226 438 20 Z" fill="#ddcfb8" filter="url(#paintEdge)"/>`,
    `<path d="M 690 390 C 786 366 870 412 900 486 C 886 558 806 594 734 560 C 676 532 652 448 690 390 Z" fill="#7b7c61" opacity=".82" filter="url(#paintEdge)"/>`,
    `<path d="M -30 500 C 130 456 310 486 466 556 C 606 620 732 594 900 506 L 900 760 C 750 834 604 846 456 784 C 300 720 132 728 -30 784 Z" fill="#b25a3c" filter="url(#paintEdge)"/>`,
    `<path d="M -30 752 C 140 702 326 728 498 798 C 646 858 782 870 900 820 L 900 1014 C 762 1048 604 1008 452 964 C 304 922 140 930 -30 994 Z" fill="#3b2d25" filter="url(#paintEdge)"/>`,
    `<path d="M -30 1002 C 150 962 336 992 520 1022 C 680 1048 806 1002 900 952 L 900 1180 L -30 1180 Z" fill="#cdb28d" filter="url(#paintEdge)"/>`,
    `<path d="M 520 930 C 640 906 760 932 880 978 C 826 1044 704 1064 568 1040 C 512 1030 480 984 520 930 Z" fill="#e3cba8" opacity=".9" filter="url(#paintEdge)"/>`,

    // Верх: светлые пастозные мазки
    paintStroke({ d: "M 20 196 C 150 132 314 132 462 186 C 566 224 664 250 760 236", color: "#f8f1e5", w: 70, hi: "#fffaf2", hiOp: 0.5 }),
    paintStroke({ d: "M 64 300 C 190 260 332 272 448 318", color: "#e9dcc7", w: 48, hiOp: 0.4, loOp: 0.22 }),
    paintStroke({ d: "M 236 62 C 338 54 424 82 500 140", color: "#e5d5be", w: 44, loOp: 0.2 }),
    paintStroke({ d: "M 760 76 C 792 158 812 240 838 322", color: "#c9b79d", w: 58, hiOp: 0.34, loOp: 0.28 }),
    paintStroke({ d: "M 600 268 C 670 300 734 322 806 328", color: "#c2aa8a", w: 34, hiOp: 0.3, loOp: 0.22 }),
    paintStroke({ d: "M 110 388 C 232 354 356 374 476 424", color: "#d9ad95", w: 42, hiOp: 0.34, loOp: 0.22 }),

    // Терракотовый пояс
    paintStroke({ d: "M -10 648 C 150 580 318 604 470 674 C 604 736 728 726 872 640", color: "#8e442f", w: 100, hi: "#d48762", hiOp: 0.3, loOp: 0.42 }),
    paintStroke({ d: "M 30 686 C 188 618 334 638 480 708 C 590 760 696 746 820 682", color: "#c16b48", w: 58, hi: "#efb08a", hiOp: 0.44, loOp: 0.22 }),
    paintStroke({ d: "M 74 592 C 200 550 336 576 452 632", color: "#e1a17b", w: 26, hi: "#f8cfae", hiOp: 0.48, loOp: 0.18 }),
    paintStroke({ d: "M 512 626 C 590 654 676 646 768 600", color: "#d78158", w: 34, hiOp: 0.44, loOp: 0.2 }),
    paintStroke({ d: "M 758 470 C 800 500 832 512 876 506", color: "#a94f35", w: 30, hiOp: 0.36, loOp: 0.26 }),

    // Тёмный умбровый слой
    paintStroke({ d: "M 22 874 C 178 814 336 840 492 890 C 618 930 746 926 850 874", color: "#30241e", w: 92, hi: "#8d7562", hiOp: 0.26, loOp: 0.42 }),
    paintStroke({ d: "M 86 826 C 226 782 372 806 496 848 C 580 876 650 884 730 864", color: "#5a4235", w: 34, hi: "#b59579", hiOp: 0.34, loOp: 0.24 }),
    paintStroke({ d: "M 236 930 C 334 944 430 946 520 926", color: "#1f1714", w: 42, hiOp: 0.16, loOp: 0.3 }),
    paintStroke({ d: "M 612 770 C 672 790 732 786 790 756", color: "#4a352a", w: 36, hiOp: 0.26, loOp: 0.28 }),

    // Нижнее песочное поле
    paintStroke({ d: "M 18 1068 C 196 1020 388 1050 574 1076 C 690 1090 806 1054 884 1004", color: "#d8be98", w: 92, hi: "#f6e6cd", hiOp: 0.36, loOp: 0.28 }),
    paintStroke({ d: "M 118 1112 C 268 1070 424 1090 592 1120", color: "#f1e2cb", w: 44, hiOp: 0.46, loOp: 0.18 }),
    paintStroke({ d: "M 80 996 C 188 970 300 976 410 1006", color: "#b59365", w: 30, hiOp: 0.32, loOp: 0.22 }),
    paintStroke({ d: "M 330 1140 C 430 1122 526 1124 624 1146", color: "#c09a6e", w: 24, hiOp: 0.3, loOp: 0.18 }),

    // Акценты
    paintStroke({ d: "M 686 500 C 714 552 744 604 792 646", color: "#74765b", w: 26, hi: "#c6c3a0", hiOp: 0.34, loOp: 0.24 }),
    paintStroke({ d: "M 704 516 C 726 558 748 592 778 620", color: "#9b9a7d", w: 10, hiOp: 0.4, loOp: 0.14 }),
    paintStroke({ d: "M 556 466 C 602 498 640 538 666 584", color: "#2a2320", w: 22, hiOp: 0.2, loOp: 0.22 }),
    paintStroke({ d: "M 250 566 C 326 550 402 562 470 590", color: "#f1e2cd", w: 18, hiOp: 0.45, loOp: 0.16 }),
    paintStroke({ d: "M 760 548 C 796 540 830 530 862 512", color: "#e9c7ac", w: 14, hiOp: 0.42, loOp: 0.14 }),
    paintStroke({ d: "M 764 170 C 788 222 800 270 806 322", color: "#b7a288", w: 10, hiOp: 0.3, loOp: 0.18 }),
    paintStroke({ d: "M 306 1208 C 400 1188 510 1192 610 1214", color: "#8d6e52", w: 18, hiOp: 0.3, loOp: 0.2 }),

    // Мелкие мазки-акценты
    paintDab(566, 586, -28, 58, 24, "#f0dcc4"),
    paintDab(444, 762, 24, 48, 20, "#7e3d2b"),
    paintDab(816, 690, -34, 46, 20, "#d88c64"),
    paintDab(118, 790, 12, 54, 22, "#c47350"),
    paintDab(672, 958, -8, 52, 22, "#5d4638"),
    paintDab(272, 1012, -14, 64, 24, "#ecd9bd"),
    paintDab(770, 1098, 10, 46, 18, "#b0815b"),
    paintDab(486, 344, -8, 56, 22, "#cdb595"),
    paintDab(866, 394, 62, 42, 18, "#6f7258"),
    paintDab(96, 454, 28, 40, 18, "#e4c8b0"),
  ].join("");

  const body = `
  <defs>
    ${commonDefs({ seed: 88, roughScale: 10, roughFreq: 0.034 })}
    ${paintingDefs()}
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.7">
      <stop offset="0" stop-color="#ded4c5"/>
      <stop offset="0.46" stop-color="#cbbdac"/>
      <stop offset="1" stop-color="#a0907f"/>
    </linearGradient>
    <radialGradient id="wallSun" cx="20%" cy="18%" r="68%">
      <stop offset="0" stop-color="#fff6e8" stop-opacity=".8"/>
      <stop offset="0.55" stop-color="#f5e3ca" stop-opacity=".2"/>
      <stop offset="1" stop-color="#f5e3ca" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="canvasEdge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#d9cbb8"/>
      <stop offset="0.5" stop-color="#b8a48c"/>
      <stop offset="1" stop-color="#7c6a57"/>
    </linearGradient>
    <linearGradient id="canvasSide" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#a38f77"/>
      <stop offset="1" stop-color="#6f5d4b"/>
    </linearGradient>
    <linearGradient id="innerShade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1b110c" stop-opacity=".22"/>
      <stop offset="0.12" stop-color="#1b110c" stop-opacity="0"/>
      <stop offset="0.88" stop-color="#1b110c" stop-opacity="0"/>
      <stop offset="1" stop-color="#1b110c" stop-opacity=".28"/>
    </linearGradient>
    <clipPath id="canvasClip"><rect x="0" y="0" width="${CW}" height="${CH}"/></clipPath>
    <clipPath id="canvasFrameClip"><rect x="0" y="0" width="${CW}" height="${CH}"/></clipPath>
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#wallSun)"/>
  <g opacity=".22" filter="url(#blur40)">
    <ellipse cx="1060" cy="360" rx="280" ry="380" fill="#7c6d5e"/>
    <ellipse cx="900" cy="1320" rx="400" ry="260" fill="#857565"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".22" style="mix-blend-mode:soft-light"/>
  <path d="M -80 0 L 470 0 L 180 1120 L -80 910 Z" fill="#fff5e4" opacity=".28" filter="url(#blur40)"/>

  <!-- Тень от холста -->
  <rect x="${CX + 26}" y="${CY + 34}" width="${CW}" height="${CH}" fill="#1a120d" opacity=".5" filter="url(#blur24)" transform="rotate(1.1 ${CX + CW / 2} ${CY + CH / 2})"/>
  <rect x="${CX + 14}" y="${CY + 18}" width="${CW}" height="${CH}" fill="#1a120d" opacity=".34" filter="url(#blur8)"/>

  <!-- Боковая грань холста -->
  <g transform="rotate(0.9 ${CX + CW / 2} ${CY + CH / 2})">
    <rect x="${CX}" y="${CY}" width="${CW + 13}" height="${CH}" fill="url(#canvasSide)"/>
    <rect x="${CX}" y="${CY + CH}" width="${CW + 13}" height="12" fill="#4e3f31"/>

    <!-- Живопись -->
    <g transform="translate(${CX} ${CY})">
      <g clip-path="url(#canvasClip)">
        ${strokes}
        <!-- Текстура холста и краски -->
        <rect x="0" y="0" width="${CW}" height="${CH}" fill="url(#weave)" opacity=".5"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" filter="url(#grain)" opacity=".42" style="mix-blend-mode:overlay"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" filter="url(#plaster)" opacity=".28" style="mix-blend-mode:soft-light"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" fill="url(#innerShade)"/>
      </g>
      <!-- Торец холста с бликом -->
      <rect x="0" y="0" width="${CW}" height="5" fill="#fff7ea" opacity=".45"/>
      <rect x="0" y="0" width="5" height="${CH}" fill="#fff7ea" opacity=".3"/>
    </g>
  </g>

  ${vignette(W, H, 0.36)}
  ${grain(W, H, 0.3)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  09. «Северный ветер» — абстрактная живопись, холодная гамма         */
/* ------------------------------------------------------------------ */

function severnyVeter() {
  const W = 1400;
  const H = 1050;
  const CX = 170;
  const CY = 156;
  const CW = 1060;
  const CH = 760;

  const strokes = [
    `<path d="M -20 420 C 140 360 300 390 460 450 C 620 510 820 520 1080 430 L 1080 800 L -20 800 Z" fill="#14242d" filter="url(#paintEdge)"/>`,
    `<path d="M -20 30 C 150 10 330 50 440 140 C 510 210 450 312 310 336 C 170 360 40 320 -20 260 Z" fill="#36505b" filter="url(#paintEdge)"/>`,
    `<path d="M 520 220 C 680 172 880 202 1080 282 L 1080 512 C 900 470 720 482 570 420 Z" fill="#4b6b75" filter="url(#paintEdge)"/>`,
    `<path d="M -20 290 C 120 270 260 310 380 380 C 480 438 540 520 520 600 C 420 640 260 610 140 552 C 60 514 -10 470 -20 420 Z" fill="#2d4c57" opacity=".9" filter="url(#paintEdge)"/>`,
    `<path d="M 700 30 C 850 30 1000 70 1080 150 L 1080 330 C 940 280 800 250 690 180 Z" fill="#5b7780" opacity=".85" filter="url(#paintEdge)"/>`,

    // Ветер: светлые диагональные мазки
    paintStroke({ d: "M -40 640 C 160 548 334 448 518 342 C 686 246 842 186 1100 122", color: "#dfe5dd", w: 78, hi: "#fffdf4", lo: "#0e1b21", hiOp: 0.5, loOp: 0.4 }),
    paintStroke({ d: "M 40 728 C 250 636 420 552 604 474 C 768 404 900 352 1100 310", color: "#9bb6bd", w: 48, hi: "#eef2eb", lo: "#0c181e", hiOp: 0.42, loOp: 0.34 }),
    paintStroke({ d: "M 160 790 C 350 722 540 644 726 558 C 866 494 986 442 1100 402", color: "#e9e6d8", w: 60, hi: "#fff9ec", lo: "#0d1a20", hiOp: 0.48, loOp: 0.38 }),
    paintStroke({ d: "M 330 618 C 436 562 528 512 630 464", color: "#f4efe2", w: 22, hiOp: 0.45, loOp: 0.2 }),
    paintStroke({ d: "M 100 486 C 208 430 312 378 430 322", color: "#6b96a3", w: 20, hiOp: 0.4, loOp: 0.24 }),
    paintStroke({ d: "M 680 696 C 818 632 944 602 1100 570", color: "#c5d4d1", w: 28, hi: "#fffaf0", loOp: 0.3, hiOp: 0.42 }),
    paintStroke({ d: "M 520 326 C 610 292 706 270 808 268", color: "#f3eee0", w: 20, hiOp: 0.46, loOp: 0.2 }),
    paintStroke({ d: "M 370 520 C 434 492 500 474 572 470", color: "#f3eee0", w: 16, hiOp: 0.4, loOp: 0.18 }),

    // Глубокие тёмные волны
    paintStroke({ d: "M -40 700 C 150 654 334 696 514 734 C 694 772 878 730 1100 640", color: "#0f1c24", w: 86, hi: "#54757f", hiOp: 0.34, loOp: 0.5 }),
    paintStroke({ d: "M 640 762 C 780 712 910 682 1100 676", color: "#1b303a", w: 36, hi: "#5f8089", hiOp: 0.3, loOp: 0.32 }),
    paintStroke({ d: "M 60 250 C 100 360 150 460 230 560", color: "#1b3540", w: 40, hiOp: 0.24, loOp: 0.3 }),
    paintStroke({ d: "M 840 250 C 900 330 950 420 1030 490", color: "#1e3a45", w: 32, hiOp: 0.25, loOp: 0.3 }),
    paintStroke({ d: "M 740 80 C 840 110 940 160 1020 230", color: "#3c5b66", w: 26, hiOp: 0.3, loOp: 0.22 }),

    // Охристые и терракотовые акценты
    paintStroke({ d: "M 46 596 C 160 556 280 508 390 446", color: "#b8834d", w: 34, hi: "#ecc48e", hiOp: 0.46, loOp: 0.26 }),
    paintStroke({ d: "M 404 668 C 506 638 592 602 686 560", color: "#9d5b3d", w: 22, hi: "#dca77f", hiOp: 0.4, loOp: 0.24 }),
    paintStroke({ d: "M 236 604 C 288 582 338 558 384 532", color: "#d7a66b", w: 14, hiOp: 0.42, loOp: 0.16 }),
    paintStroke({ d: "M 838 520 C 884 502 928 486 974 464", color: "#b27a49", w: 18, hiOp: 0.4, loOp: 0.2 }),

    paintDab(560, 388, -38, 58, 22, "#f1ecdf"),
    paintDab(300, 660, 24, 48, 20, "#c9965d"),
    paintDab(680, 500, -34, 46, 18, "#c9dad6"),
    paintDab(930, 610, 14, 42, 18, "#e7e1d2"),
    paintDab(140, 330, 40, 44, 18, "#698f9c"),
    paintDab(770, 238, -20, 44, 18, "#a8c0c4"),
    paintDab(480, 130, -24, 38, 16, "#547783"),
    paintDab(880, 380, 30, 34, 14, "#d0a066"),
  ].join("");

  const body = `
  <defs>
    ${commonDefs({ seed: 99, roughScale: 10, roughFreq: 0.034 })}
    ${paintingDefs()}
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0" stop-color="#c8c3b7"/>
      <stop offset="0.5" stop-color="#b2ada1"/>
      <stop offset="1" stop-color="#8e897d"/>
    </linearGradient>
    <radialGradient id="wallSun" cx="16%" cy="12%" r="64%">
      <stop offset="0" stop-color="#fbf5e8" stop-opacity=".72"/>
      <stop offset="0.55" stop-color="#eae0cd" stop-opacity=".18"/>
      <stop offset="1" stop-color="#eae0cd" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8d8579"/>
      <stop offset="0.35" stop-color="#71695f"/>
      <stop offset="1" stop-color="#4e4841"/>
    </linearGradient>
    <linearGradient id="frameWood" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a18162"/>
      <stop offset="0.3" stop-color="#6f543c"/>
      <stop offset="0.62" stop-color="#4b3625"/>
      <stop offset="1" stop-color="#2c1f15"/>
    </linearGradient>
    <linearGradient id="frameLight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e2c29b"/>
      <stop offset="0.5" stop-color="#9c7b5a"/>
      <stop offset="1" stop-color="#5c4330"/>
    </linearGradient>
    <linearGradient id="innerShade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#071116" stop-opacity=".34"/>
      <stop offset="0.09" stop-color="#071116" stop-opacity="0"/>
      <stop offset="0.9" stop-color="#071116" stop-opacity="0"/>
      <stop offset="1" stop-color="#071116" stop-opacity=".24"/>
    </linearGradient>
    <clipPath id="canvasClip"><rect x="0" y="0" width="${CW}" height="${CH}"/></clipPath>
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#wallSun)"/>
  <g opacity=".24" filter="url(#blur40)">
    <ellipse cx="1220" cy="300" rx="260" ry="360" fill="#666157"/>
    <ellipse cx="1040" cy="920" rx="340" ry="240" fill="#6e685e"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".22" style="mix-blend-mode:soft-light"/>
  <path d="M -100 0 L 520 0 L 240 980 L -100 780 Z" fill="#fff7e9" opacity=".34" filter="url(#blur40)"/>

  <!-- Пол -->
  <rect x="0" y="972" width="${W}" height="78" fill="url(#floor)"/>
  <path d="M 0 972 L ${W} 972" fill="none" stroke="#48423b" stroke-width="4" opacity=".5"/>
  <path d="M 0 978 L ${W} 978" fill="none" stroke="#e3d5c0" stroke-width="2" opacity=".25"/>

  <!-- Тень рамы -->
  <rect x="180" y="166" width="1100" height="800" fill="#17110c" opacity=".5" filter="url(#blur24)" transform="rotate(0.7 720 560)"/>
  <rect x="166" y="154" width="1094" height="794" fill="#17110c" opacity=".36" filter="url(#blur8)" transform="rotate(0.7 720 560)"/>

  <!-- Рама и живопись -->
  <g transform="rotate(0.7 720 560)">
    <rect x="152" y="138" width="1096" height="796" fill="url(#frameWood)" filter="url(#roughFine)"/>
    <rect x="152" y="138" width="1096" height="796" fill="none" stroke="url(#frameLight)" stroke-width="7"/>
    <rect x="160" y="146" width="1080" height="780" fill="none" stroke="#1c120b" stroke-width="4" opacity=".55"/>
    <path d="M 152 138 L 1248 138" stroke="#f0d3ad" stroke-width="3" opacity=".5"/>
    <path d="M 152 138 L 152 934" stroke="#d8b890" stroke-width="3" opacity=".38"/>
    <g transform="translate(${CX} ${CY})">
      <rect x="0" y="0" width="${CW}" height="${CH}" fill="#233b45"/>
      <g clip-path="url(#canvasClip)">
        ${strokes}
        <rect x="0" y="0" width="${CW}" height="${CH}" fill="url(#weave)" opacity=".42"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" filter="url(#grain)" opacity=".42" style="mix-blend-mode:overlay"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" filter="url(#plaster)" opacity=".26" style="mix-blend-mode:soft-light"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" fill="url(#innerShade)"/>
      </g>
    </g>
  </g>

  ${vignette(W, H, 0.4)}
  ${grain(W, H, 0.3)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  10. «Линия берега» — минималистичная живопись                       */
/* ------------------------------------------------------------------ */

function liniyaBerega() {
  const W = 1400;
  const H = 1050;
  const CX = 170;
  const CY = 165;
  const CW = 1060;
  const CH = 740;

  const strokes = [
    // Небо
    `<path d="M -20 16 C 200 2 440 14 640 32 C 820 48 980 28 1080 12 L 1080 142 C 880 164 690 152 500 146 C 300 140 120 162 -20 140 Z" fill="#efe8dc" filter="url(#paintEdge)"/>`,
    `<path d="M -20 118 C 240 98 480 124 720 120 C 880 118 990 106 1080 94 L 1080 214 C 880 230 660 218 460 212 C 280 206 120 222 -20 206 Z" fill="#e2d8c9" filter="url(#paintEdge)"/>`,
    `<path d="M 620 168 C 760 154 940 162 1080 182 L 1080 264 C 930 254 770 256 630 242 Z" fill="#eae0d0" opacity=".86" filter="url(#paintEdge)"/>`,
    paintStroke({ d: "M -20 60 C 180 44 380 60 580 52 C 760 44 900 56 1080 42", color: "#f6f0e5", w: 36, hiOp: 0.42, loOp: 0.16 }),
    paintStroke({ d: "M 120 184 C 300 172 470 186 650 176", color: "#d6cbbb", w: 28, hiOp: 0.3, loOp: 0.16 }),
    paintStroke({ d: "M 720 84 C 820 78 920 84 1020 76", color: "#ece3d5", w: 22, hiOp: 0.36, loOp: 0.14 }),
    paintStroke({ d: "M -30 288 C 160 280 340 294 540 286 C 740 278 920 292 1100 282", color: "#e2c2a9", w: 18, hiOp: 0.34, loOp: 0.16 }),

    // Море
    `<path d="M -30 300 C 180 282 380 302 580 296 C 760 290 920 302 1090 288 L 1090 566 C 900 590 700 574 500 578 C 320 582 140 572 -30 590 Z" fill="#6f8a8d" filter="url(#paintEdge)"/>`,
    `<path d="M -30 442 C 180 432 380 450 580 444 C 760 440 920 450 1090 434 L 1090 572 C 910 596 710 582 510 586 C 330 590 140 580 -30 598 Z" fill="#4c6970" filter="url(#paintEdge)"/>`,
    paintStroke({ d: "M -20 336 C 170 326 350 340 540 332 C 730 324 900 338 1090 326", color: "#8ea6a5", w: 36, hi: "#e3e8e0", lo: "#1d2e34", hiOp: 0.36, loOp: 0.3 }),
    paintStroke({ d: "M 40 388 C 210 376 380 392 560 384 C 730 378 900 390 1050 380", color: "#a7bbba", w: 18, hi: "#eef0e8", lo: "#1d2e34", hiOp: 0.42, loOp: 0.2 }),
    paintStroke({ d: "M 120 430 C 300 420 470 436 640 428", color: "#bdccca", w: 12, hiOp: 0.45, loOp: 0.16 }),
    paintStroke({ d: "M -20 486 C 170 474 350 490 540 484 C 720 478 900 490 1090 474", color: "#39565f", w: 54, hi: "#7e9ba0", lo: "#0d1a20", hiOp: 0.32, loOp: 0.4 }),
    paintStroke({ d: "M 240 528 C 400 518 560 534 730 524 C 850 518 960 526 1060 516", color: "#2f4952", w: 28, hi: "#7d9a9f", hiOp: 0.28, loOp: 0.26 }),
    paintStroke({ d: "M 560 390 C 650 382 740 390 830 382", color: "#d6e0db", w: 10, hiOp: 0.42, loOp: 0.14 }),
    paintStroke({ d: "M 60 352 C 140 346 220 352 300 348", color: "#eef0e8", w: 9, hiOp: 0.45, loOp: 0.12 }),

    // Песок
    `<path d="M -30 552 C 180 536 380 556 580 548 C 760 542 920 556 1090 536 L 1090 790 L -30 790 Z" fill="#d4bb9a" filter="url(#paintEdge)"/>`,
    `<path d="M -30 614 C 180 594 370 614 560 608 C 760 600 930 612 1090 592 L 1090 790 L -30 790 Z" fill="#c4a784" filter="url(#paintEdge)"/>`,
    paintStroke({ d: "M 20 666 C 200 644 400 662 600 654 C 780 646 930 654 1080 636", color: "#e4d2b9", w: 42, hiOp: 0.42, loOp: 0.22 }),
    paintStroke({ d: "M 100 704 C 270 682 450 696 630 686 C 790 678 930 686 1060 670", color: "#ecdcc5", w: 26, hiOp: 0.44, loOp: 0.16 }),
    paintStroke({ d: "M -20 736 C 180 716 380 730 580 720 C 780 712 930 722 1090 702", color: "#b3926d", w: 30, hiOp: 0.32, loOp: 0.24 }),
    paintStroke({ d: "M 300 632 C 420 624 540 628 660 620", color: "#ead7bc", w: 12, hiOp: 0.4, loOp: 0.14 }),

    // Линия прибоя
    paintStroke({ d: "M -30 550 C 160 534 330 558 500 550 C 690 542 860 554 1090 528", color: "#28424a", w: 20, hi: "#9ab0af", lo: "#0e1b20", hiOp: 0.44, loOp: 0.36 }),
    paintStroke({ d: "M -30 574 C 170 560 350 582 540 570 C 730 560 900 570 1090 546", color: "#3a555d", w: 22, hi: "#8ca6a8", hiOp: 0.34, loOp: 0.34 }),
    // Терракотовая линия берега — главный акцент
    paintStroke({ d: "M -30 604 C 160 588 350 610 540 596 C 730 584 900 596 1090 568", color: "#b66242", w: 26, hi: "#e4a27c", lo: "#4b2418", hiOp: 0.48, loOp: 0.3 }),
    paintStroke({ d: "M 560 616 C 670 608 780 610 890 594 C 950 586 1010 574 1070 562", color: "#c77954", w: 14, hiOp: 0.42, loOp: 0.2 }),

    // Камни у кромки воды
    `<g>
      <ellipse cx="888" cy="558" rx="58" ry="9" fill="#2d4249" opacity=".45" filter="url(#blur4)"/>
      <path d="M 836 544 C 838 520 858 506 880 510 C 898 514 906 530 902 547 Z" fill="#2d393b" filter="url(#roughFine)"/>
      <path d="M 904 546 C 906 530 920 520 934 524 C 946 528 950 538 948 548 Z" fill="#3d4a4b" filter="url(#roughFine)"/>
      <path d="M 848 528 C 858 516 870 514 882 516" fill="none" stroke="#c3cdc7" stroke-width="4" stroke-linecap="round" opacity=".46" filter="url(#blur2)"/>
      <path d="M 914 534 C 920 528 928 526 934 530" fill="none" stroke="#aebcb8" stroke-width="3" stroke-linecap="round" opacity=".4"/>
    </g>`,

    paintDab(290, 380, 2, 62, 14, "#dde5df"),
    paintDab(720, 376, -2, 50, 12, "#e6ebe4"),
    paintDab(180, 514, 0, 70, 12, "#8aa3a5"),
    paintDab(760, 590, 4, 48, 10, "#d8936c"),
    paintDab(430, 650, -2, 80, 18, "#f0e2cd"),
    paintDab(230, 224, -4, 74, 18, "#f7f1e7"),
  ].join("");

  const body = `
  <defs>
    ${commonDefs({ seed: 110, roughScale: 9, roughFreq: 0.036 })}
    ${paintingDefs()}
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0.75">
      <stop offset="0" stop-color="#dfd6c8"/>
      <stop offset="0.46" stop-color="#cbbfb0"/>
      <stop offset="1" stop-color="#9e9081"/>
    </linearGradient>
    <radialGradient id="wallSun" cx="18%" cy="16%" r="66%">
      <stop offset="0" stop-color="#fff7ea" stop-opacity=".82"/>
      <stop offset="0.55" stop-color="#f4e4cc" stop-opacity=".2"/>
      <stop offset="1" stop-color="#f4e4cc" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="frameOak" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#c8a67f"/>
      <stop offset="0.35" stop-color="#a07e5c"/>
      <stop offset="0.72" stop-color="#755840"/>
      <stop offset="1" stop-color="#4a3627"/>
    </linearGradient>
    <linearGradient id="innerShade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2c1e12" stop-opacity=".26"/>
      <stop offset="0.08" stop-color="#2c1e12" stop-opacity="0"/>
      <stop offset="0.9" stop-color="#2c1e12" stop-opacity="0"/>
      <stop offset="1" stop-color="#2c1e12" stop-opacity=".22"/>
    </linearGradient>
    <clipPath id="canvasClip"><rect x="0" y="0" width="${CW}" height="${CH}"/></clipPath>
  </defs>

  <!-- Стена -->
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <rect width="${W}" height="${H}" fill="url(#wallSun)"/>
  <g opacity=".22" filter="url(#blur40)">
    <ellipse cx="1150" cy="330" rx="280" ry="380" fill="#7c6d5f"/>
    <ellipse cx="980" cy="900" rx="360" ry="260" fill="#847464"/>
  </g>
  <rect width="${W}" height="${H}" filter="url(#plaster)" opacity=".22" style="mix-blend-mode:soft-light"/>
  <path d="M -80 0 L 470 0 L 200 1050 L -80 860 Z" fill="#fff6e7" opacity=".34" filter="url(#blur40)"/>

  <!-- Тень рамы -->
  <rect x="180" y="176" width="1100" height="780" fill="#1a120c" opacity=".46" filter="url(#blur24)" transform="rotate(-1 720 560)"/>
  <rect x="166" y="164" width="1094" height="774" fill="#1a120c" opacity=".34" filter="url(#blur8)" transform="rotate(-1 720 560)"/>

  <!-- Рама-флоатер и живопись -->
  <g transform="rotate(-1 720 560)">
    <rect x="150" y="145" width="1100" height="780" fill="url(#frameOak)" filter="url(#roughFine)"/>
    <rect x="150" y="145" width="1100" height="780" fill="none" stroke="#e0c29e" stroke-width="4" opacity=".6"/>
    <rect x="168" y="163" width="1064" height="744" fill="none" stroke="#24170f" stroke-width="5" opacity=".6"/>
    <rect x="158" y="153" width="1084" height="764" fill="none" stroke="#2e2016" stroke-width="3" opacity=".35"/>
    <g transform="translate(${CX} ${CY})">
      <rect x="0" y="0" width="${CW}" height="${CH}" fill="#e8e0d3"/>
      <g clip-path="url(#canvasClip)">
        ${strokes}
        <rect x="0" y="0" width="${CW}" height="${CH}" fill="url(#weave)" opacity=".4"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" filter="url(#grain)" opacity=".38" style="mix-blend-mode:overlay"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" filter="url(#plaster)" opacity=".24" style="mix-blend-mode:soft-light"/>
        <rect x="0" y="0" width="${CW}" height="${CH}" fill="url(#innerShade)"/>
      </g>
    </g>
  </g>

  <!-- Небольшая тень от угла на стене -->
  <path d="M 150 145 L 1250 145" stroke="#fff6e8" stroke-width="2" opacity=".35"/>

  ${vignette(W, H, 0.34)}
  ${grain(W, H, 0.3)}
  `;

  return svgDoc(W, H, body);
}

/* ------------------------------------------------------------------ */
/*  Рендер                                                             */
/* ------------------------------------------------------------------ */

const ARTWORKS = [
  { name: "tektonika", w: 1200, h: 1350, render: tektonika },
  { name: "meridian", w: 1400, h: 1050, render: meridian },
  { name: "oreol", w: 1200, h: 1500, render: oreol },
  { name: "utes", w: 1400, h: 1050, render: utes },
  { name: "plast", w: 1200, h: 1500, render: plast },
  { name: "opora", w: 1200, h: 1500, render: opora },
  { name: "grot", w: 1200, h: 1200, render: grot },
  { name: "sloi-tishiny", w: 1200, h: 1500, render: sloiTishiny },
  { name: "severny-veter", w: 1400, h: 1050, render: severnyVeter },
  { name: "liniya-berega", w: 1400, h: 1050, render: liniyaBerega },
];

async function renderOne(art) {
  const svg = art.render();
  const file = path.join(OUT_DIR, `${art.name}.webp`);
  await sharp(Buffer.from(svg), { density: 96 })
    .resize(art.w, art.h)
    .webp({ quality: 88, effort: 4 })
    .toFile(file);
  console.log(`✓ ${art.name}.webp (${art.w}×${art.h})`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const onlyArg = process.argv.find((a) => a.startsWith("--only="));
  const only = onlyArg ? onlyArg.split("=")[1].split(",") : null;
  const list = only ? ARTWORKS.filter((a) => only.includes(a.name)) : ARTWORKS;
  for (const art of list) {
    await renderOne(art);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
