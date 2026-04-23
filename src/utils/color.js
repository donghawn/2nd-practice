/**
 * Color interpolation utilities.
 *
 * 시간대에 따라 라이트/다크 테마를 보간할 때 사용한다.
 * `#RRGGBB` 또는 `#RRGGBBAA` hex 문자열을 입력/출력으로 취한다.
 */

/**
 * `#RRGGBB` 또는 `#RRGGBBAA` hex를 { r, g, b, a }로 파싱.
 * a는 0~1 범위. 알파가 없으면 1로 간주.
 *
 * @param {string} hex
 * @returns {{ r: number, g: number, b: number, a: number }}
 */
function parseHex(hex) {
  const s = hex.replace('#', '');
  const r = parseInt(s.slice(0, 2), 16);
  const g = parseInt(s.slice(2, 4), 16);
  const b = parseInt(s.slice(4, 6), 16);
  const a = s.length === 8 ? parseInt(s.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

function toHex({ r, g, b, a }) {
  const h = (n) => Math.round(n).toString(16).padStart(2, '0');
  const base = `#${h(r)}${h(g)}${h(b)}`;
  return a === 1 ? base : `${base}${h(a * 255)}`;
}

const lerp = (a, b, t) => a + (b - a) * t;

/**
 * 두 hex 색상을 t(0~1)로 선형 보간.
 * 알파 채널도 함께 보간된다.
 *
 * @param {string} a - 시작 색상 (`#RRGGBB` 또는 `#RRGGBBAA`)
 * @param {string} b - 종료 색상 (동일 규격)
 * @param {number} t - 보간 비율 0~1
 * @returns {string} 보간된 hex
 */
export function mixColor(a, b, t) {
  const A = parseHex(a);
  const B = parseHex(b);
  return toHex({
    r: lerp(A.r, B.r, t),
    g: lerp(A.g, B.g, t),
    b: lerp(A.b, B.b, t),
    a: lerp(A.a, B.a, t),
  });
}
