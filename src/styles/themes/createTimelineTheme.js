/**
 * Timeline Theme Factory
 *
 * 하루의 시간(0~24)을 입력받아 그 시간대에 맞는 MUI 테마를 반환한다.
 *
 * - `hour <= 12`  : 라이트 테마 (`defaultTheme`) 고정 — 한낮의 순간만
 * - `hour >= 24`  : 다크 테마 (`darkTheme`) 고정 — 자정
 * - 그 사이(12~24) : ease-in(pow 0.4) 커브로 front-load 된 전환
 *
 * 동일 시간 반복 호출 시 재계산을 피하기 위해 0.1 단위로 양자화해 캐시한다.
 *
 * Usage:
 *   const theme = createTimelineTheme(hour);
 *   <ThemeProvider theme={ theme }>...</ThemeProvider>
 */

import { createTheme } from '@mui/material/styles';
import defaultTheme from './default';
import darkTheme from './darkTheme';
import { mixColor } from '../../utils/color';

/** 반복 호출 시 동일 hour 값의 테마 생성을 피하기 위한 캐시 */
const CACHE = new Map();

/**
 * 12~24시 구간(12시간) 안에서의 보간 비율(0~1). 구간 밖은 0 또는 1.
 *
 * 커브는 **pow 0.4 의 강한 ease-in** — 정오 이후 빠르게 황혼으로 기울고, 저녁에
 * 이미 깊은 톤에 도달한 뒤 자정까지 완만히 더 가라앉는다.
 *     · 12시 → 0.00 (한낮 · 라이트 끝)
 *     · 14시 → 0.49 (오후 기울기 시작)
 *     · 16시 → 0.66 (저녁 — 이미 충분히 어두움)
 *     · 18시 → 0.76 (노을)
 *     · 20시 → 0.85 (밤)
 *     · 22시 → 0.93 (깊은 밤)
 *     · 24시 → 1.00 (한밤)
 *
 * 테마 팔레트/그림자뿐 아니라, 시간을 구독하는 모든 시각 요소
 * (예: ProductCard의 Day/Night 이미지 블렌드)가 **같은 비율**을 공유해야
 * "시간의 결"이 깨지지 않는다. 이 함수를 단일 진실원천으로 사용한다.
 */
export function getTimelineBlend(hour) {
  if (hour <= 12) return 0;
  if (hour >= 24) return 1;
  const linear = (hour - 12) / 12;
  return Math.pow(linear, 0.4);
}

/**
 * t=0.5 에서 깔끔하게 값이 전환되는 step-crossover.
 *
 * 텍스트·primary·common 같은 **높은 콘트라스트가 필요한 토큰**은 선형 lerp 를
 * 쓰면 중간(t=0.5)에서 bg 의 중간값과 같은 mid-grey 로 수렴해 콘트라스트를
 * 잃는다. 이 경우 step 을 써서 bg 가 50% 어두워질 때 텍스트는 즉시 라이트 쪽
 * 값으로 점프시키고, 전체 시각 smoothness 는 글로벌 900ms CSS transition 이
 * 처리한다.
 */
function stepAtMid(lightVal, darkVal, t) {
  return t < 0.5 ? lightVal : darkVal;
}

/**
 * 라이트/다크 팔레트의 "보간 대상" 필드만 lerp 하여 새 팔레트 생성.
 * secondary·error·warning·info·success·brand·timeline 등은 라이트 값 그대로 둔다.
 */
function mixPalette(light, dark, t) {
  const mix = (a, b) => mixColor(a, b, t);
  const step = (a, b) => stepAtMid(a, b, t);

  const mixedAction = Object.fromEntries(
    Object.entries(light.action).map(([k, v]) => {
      const dv = dark.action[k];
      if (typeof v === 'string' && typeof dv === 'string') return [k, mix(v, dv)];
      return [k, v];
    }),
  );

  const mixedGrey = Object.fromEntries(
    Object.entries(light.grey).map(([k, v]) => {
      const dv = dark.grey[k];
      return [k, dv ? mix(v, dv) : v];
    }),
  );

  return {
    ...light,
    mode: t < 0.5 ? 'light' : 'dark',
    /** 배경은 선형 — 앰비언트한 톤 변화를 만든다. */
    background: {
      default: mix(light.background.default, dark.background.default),
      paper: mix(light.background.paper, dark.background.paper),
    },
    /** 텍스트는 step — t<0.5 라이트 텍스트 값(어두움) / t≥0.5 다크 텍스트 값(밝음).
     *  글로벌 CSS transition 이 900ms 곡선으로 색을 smoothing. */
    text: {
      primary: step(light.text.primary, dark.text.primary),
      secondary: step(light.text.secondary, dark.text.secondary),
      disabled: step(light.text.disabled, dark.text.disabled),
    },
    divider: mix(light.divider, dark.divider),
    action: mixedAction,
    /** primary 는 상호작용 강조색으로 고콘트라스트가 필요 → main/contrastText 는 step. */
    primary: {
      light: mix(light.primary.light, dark.primary.light),
      main: step(light.primary.main, dark.primary.main),
      dark: mix(light.primary.dark, dark.primary.dark),
      contrastText: step(light.primary.contrastText, dark.primary.contrastText),
    },
    /** common.black/white 는 Chip 배경 등 고콘트라스트 쌍으로 사용되므로 step. */
    common: {
      black: step(light.common.black, dark.common.black),
      white: step(light.common.white, dark.common.white),
    },
    grey: mixedGrey,
  };
}

/**
 * shadows 배열(25칸)의 각 문자열 안에 들어있는 rgba(...)의 RGB 성분만 lerp 한다.
 * 라이트: warm black 기반 / 다크: warm white 기반 → 16~20시 사이 자연스럽게 전환.
 */
function mixShadows(lightShadows, darkShadows, t) {
  return lightShadows.map((s, i) => {
    if (s === 'none') return 'none';
    const ls = s.match(/rgba?\(([^)]+)\)/);
    const ds = darkShadows[i]?.match(/rgba?\(([^)]+)\)/);
    if (!ls || !ds) return s;
    const [lr, lg, lb, la] = ls[1].split(',').map((n) => parseFloat(n));
    const [dr, dg, db] = ds[1].split(',').map((n) => parseFloat(n));
    const r = Math.round(lr + (dr - lr) * t);
    const g = Math.round(lg + (dg - lg) * t);
    const b = Math.round(lb + (db - lb) * t);
    return s.replace(/rgba?\([^)]+\)/, `rgba(${ r }, ${ g }, ${ b }, ${ la })`);
  });
}

/**
 * 주어진 시간에 대응하는 MUI 테마를 반환.
 *
 * @param {number} hour - 시간 (0~24, 바깥은 clamp)
 * @returns MUI Theme
 */
export function createTimelineTheme(hour) {
  const h = Math.min(24, Math.max(0, hour));
  const key = Math.round(h * 10) / 10;
  if (CACHE.has(key)) return CACHE.get(key);

  let theme;
  if (h <= 12) {
    theme = defaultTheme;
  } else if (h >= 24) {
    theme = darkTheme;
  } else {
    const t = getTimelineBlend(h);
    theme = createTheme({
      ...defaultTheme,
      palette: mixPalette(defaultTheme.palette, darkTheme.palette, t),
      shadows: mixShadows(defaultTheme.shadows, darkTheme.shadows, t),
    });
  }

  CACHE.set(key, theme);
  return theme;
}

export default createTimelineTheme;
