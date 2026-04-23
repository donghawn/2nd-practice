/**
 * Timeline Transition CSS
 *
 * 시간(hour)에 따라 팔레트 값이 바뀔 때 MUI 컴포넌트의 색상·경계·그림자가
 * 브라우저 레벨에서 부드럽게 보간되도록 하는 글로벌 전환 규칙.
 *
 * 라이트·다크 양쪽 테마의 `MuiCssBaseline.styleOverrides`에 동일하게 주입된다.
 *
 * - 지속 시간 : 900ms
 * - 이징      : cubic-bezier(0.32, 0.72, 0, 1)  (프로젝트 표준 smooth 커브)
 * - 감소 모션 : prefers-reduced-motion 존중
 */

const DURATION = '900ms';
const EASING = 'cubic-bezier(0.32, 0.72, 0, 1)';
/**
 * 텍스트 color 만 별도의 짧은 duration 으로 묶는다.
 *
 * 배경이 900ms 로 천천히 흐르는 동안, 텍스트가 같은 속도로 보간되면 중간 구간에서
 * 둘 다 mid-grey 에 머물러 콘트라스트가 소실된다. 텍스트를 먼저(300ms) 최종값으로
 * 스냅시키면, bg 가 서서히 따라오는 동안에도 text 는 항상 반대편 색에 있다.
 */
const TEXT_DURATION = '300ms';

const BODY_TRANSITION = [
  `background-color ${ DURATION } ${ EASING }`,
  `color ${ TEXT_DURATION } ${ EASING }`,
].join(', ');

const SURFACE_TRANSITION = [
  `background-color ${ DURATION } ${ EASING }`,
  `color ${ TEXT_DURATION } ${ EASING }`,
  `border-color ${ DURATION } ${ EASING }`,
  `box-shadow ${ DURATION } ${ EASING }`,
].join(', ');

const SURFACE_SELECTORS = [
  '.MuiPaper-root',
  '.MuiCard-root',
  '.MuiInput-root',
  '.MuiOutlinedInput-root',
  '.MuiChip-root',
  '.MuiDivider-root',
  '.MuiAppBar-root',
  '.MuiDrawer-paper',
  '.MuiTypography-root',
].join(', ');

/**
 * 주어진 body 스타일(배경색 등)을 보존하면서 transition 규칙을 얹어 돌려준다.
 * 라이트·다크 테마가 body의 `backgroundColor`가 서로 다르기 때문에,
 * 각 테마에서 이 헬퍼로 확장해 사용한다.
 *
 * @param {object} bodyBase - 기존 body 스타일 객체 (backgroundColor 등)
 * @returns {object} MuiCssBaseline.styleOverrides 오버라이드 객체
 */
export function withTimelineTransition(bodyBase = {}) {
  return {
    body: {
      ...bodyBase,
      transition: BODY_TRANSITION,
    },
    [SURFACE_SELECTORS]: {
      transition: SURFACE_TRANSITION,
    },
    '@media (prefers-reduced-motion: reduce)': {
      [`body, ${ SURFACE_SELECTORS }`]: {
        transition: 'none',
      },
    },
  };
}

export default withTimelineTransition;
