import { forwardRef } from 'react';
import { Link as RouterLink, useLocation, matchPath } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { ArrowLeft } from 'lucide-react';
import { GNB } from '../navigation/GNB';
import { CartButton } from '../navigation/CartButton';
import { Footer } from './Footer';

/**
 * DefaultLogo — Lumenstate 워드마크. 클릭 시 홈(`/`) 으로 이동.
 * 브랜드 디스플레이 세리프(Tiempos Headline) 로 렌더 — theme.typography.h1
 * 의 fontFamily 를 참조해 body(Pretendard) 가 아닌 display 쪽을 상속한다.
 * AppShell 외부(스토리북 등)에서도 로고 prop 을 명시적으로 주입하면 override 가능.
 */
function DefaultLogo() {
  return (
    <Typography
      component={ RouterLink }
      to="/"
      variant="overline"
      sx={ (theme) => ({
        fontFamily: theme.typography.h1.fontFamily,
        color: 'text.primary',
        textDecoration: 'none',
        letterSpacing: '0.08em',
        fontWeight: 500,
        fontSize: '1.15rem',
        lineHeight: 1,
        textTransform: 'none',
      }) }
    >
      Lumenstate
    </Typography>
  );
}

/**
 * DefaultHeaderActions — 헤더 우측 상시 액션.
 *
 * 현재 라우트를 `useLocation()` 으로 구독해 **페이지-aware** 하게 동작한다:
 * - `/product/:id` 경로에서는 좌측에 "All products" 백 링크를 표시 (사용자가
 *   상세에서도 목록으로 돌아갈 단서를 제공).
 * - 다른 경로(`/` 등)에서는 백 링크를 생략.
 *
 * 우측 끝에는 항상 `CartButton` (useCart 구독, 아이템 수 배지) 을 둔다.
 */
function DefaultHeaderActions() {
  const location = useLocation();
  const isProductDetail = matchPath('/product/:id', location.pathname) != null;

  return (
    <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
      { isProductDetail && (
        <Button
          component={ RouterLink }
          to="/"
          size="small"
          startIcon={ <ArrowLeft size={ 16 } /> }
          sx={ {
            color: 'text.primary',
            textTransform: 'none',
            letterSpacing: '0.02em',
            fontSize: '0.8125rem',
            fontWeight: 500,
            px: 1,
            '&:hover': {
              backgroundColor: 'transparent',
              color: 'text.secondary',
            },
          } }
        >
          All products
        </Button>
      ) }
      <CartButton />
    </Box>
  );
}

/**
 * AppShell 컴포넌트
 *
 * 반응형 레이아웃 쉘. 상단 GNB(페이지-aware 기본 로고/액션 제공) + 메인 영역
 * + 하단 Footer 로 구성된다. 주요 prop 은 모두 오버라이드 가능하지만, **기본값
 * 만으로도 Lumenstate 헤더/푸터가 완성된 상태로 동작**한다.
 *
 * 기본값 구성:
 * - `logo` = `<DefaultLogo />` — Lumenstate 워드마크 (홈 링크)
 * - `headerPersistent` = `<DefaultHeaderActions />` — `useLocation` 으로 경로를
 *   구독해 `/product/:id` 에서만 "All products" 백 링크를 추가, 우측 끝에는
 *   항상 `CartButton`(useCart 배지)
 * - `hasFooter` = `true` — 브랜드 푸터를 메인 하단에 자동 배치
 *
 * 주의: 기본값은 `useLocation`/`useCart` 훅을 사용하므로 본 컴포넌트는
 * BrowserRouter + CartProvider 트리 안에서 마운트되어야 한다. 스토리북 등
 * 격리 환경에서는 `logo` / `headerPersistent` / `hasFooter={false}` 로 명시
 * 오버라이드할 것.
 *
 * Props:
 * @param {node} logo - 로고 영역 [Optional, 기본값: Lumenstate 워드마크 링크]
 * @param {node} headerPersistent - 헤더 우측 상시 액션 [Optional, 기본값: 페이지-aware 백링크 + CartButton]
 * @param {node} headerCollapsible - 모바일 드로어로 이동할 네비 콘텐츠 [Optional]
 * @param {node} drawerHeader - 드로어 상단 커스텀 요소 [Optional]
 * @param {node} drawerFooter - 드로어 하단 커스텀 요소 [Optional]
 * @param {node} children - 메인 콘텐츠 영역 [Required]
 * @param {boolean} hasFooter - 하단 Footer 표시 여부 [Optional, 기본값: true]
 * @param {node} footer - Footer override. 미지정 시 기본 `<Footer />` [Optional]
 * @param {string} breakpoint - 반응형 전환 브레이크포인트 ('sm' | 'md' | 'lg') [Optional, 기본값: 'md']
 * @param {number} headerHeight - 헤더 높이 (px) [Optional, 기본값: 64]
 * @param {number} drawerWidth - 드로어 너비 (px) [Optional, 기본값: 280]
 * @param {boolean} hasHeaderBorder - 헤더 하단 보더 [Optional, 기본값: true]
 * @param {boolean} isHeaderSticky - 헤더 고정 [Optional, 기본값: true]
 * @param {boolean} isHeaderTransparent - 헤더 투명 배경 [Optional, 기본값: false]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * // 랜딩/상세에서 기본값 그대로 사용
 * <AppShell>
 *   <Routes>...</Routes>
 * </AppShell>
 *
 * // 스토리북 환경 — 기본값 꺼서 훅 의존 제거
 * <AppShell
 *   logo={<Box>Brand</Box>}
 *   headerPersistent={null}
 *   hasFooter={false}
 * >
 *   <Content />
 * </AppShell>
 */
const AppShell = forwardRef(function AppShell({
  logo,
  headerPersistent,
  headerCollapsible,
  drawerHeader,
  drawerFooter,
  children,
  hasFooter = true,
  footer,
  breakpoint = 'md',
  headerHeight = 64,
  drawerWidth = 280,
  hasHeaderBorder = true,
  isHeaderSticky = true,
  isHeaderTransparent = false,
  sx,
  ...props
}, ref) {
  /**
   * 훅을 조건부로 호출하지 않기 위해 기본값은 JSX 로 준비 — 호출부에서
   * 명시적으로 `null` 을 넘기면 해당 슬롯을 비울 수 있다(스토리북 등).
   */
  const resolvedLogo = logo === undefined ? <DefaultLogo /> : logo;
  const resolvedPersistent = headerPersistent === undefined
    ? <DefaultHeaderActions />
    : headerPersistent;
  const resolvedFooter = footer === undefined ? <Footer /> : footer;

  return (
    <Box
      ref={ ref }
      sx={ {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        ...sx,
      } }
      { ...props }
    >
      <GNB
        logo={ resolvedLogo }
        navContent={ headerCollapsible }
        persistent={ resolvedPersistent }
        drawerHeader={ drawerHeader }
        drawerFooter={ drawerFooter }
        breakpoint={ breakpoint }
        height={ headerHeight }
        drawerWidth={ drawerWidth }
        hasBorder={ hasHeaderBorder }
        isSticky={ isHeaderSticky }
        isTransparent={ isHeaderTransparent }
      />

      <Box
        component="main"
        sx={ {
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        } }
      >
        { children }
      </Box>

      { hasFooter && resolvedFooter }
    </Box>
  );
});

export { AppShell };
