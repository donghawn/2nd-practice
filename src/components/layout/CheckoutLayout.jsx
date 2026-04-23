import { Link, Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * CheckoutLayout 컴포넌트
 *
 * 체크아웃 플로우용 격리된 앱 셸. UX 문서 시나리오 3 "집중된 체크아웃" 을
 * 구현한다 — GNB, 타임라인 컨트롤, 네비게이션 메뉴 등 **유혹 요소를 모두 제거**
 * 하고 상단에는 워드마크 로고만 남긴다. 로고는 홈(`/`)으로 돌아가는 단일
 * 출구 역할을 한다.
 *
 * 동작 방식:
 * 1. 상단 로고 바 (고정 높이 64px, 하단 디바이더). 로고 클릭 시 랜딩 복귀.
 * 2. `<Outlet />` 로 하위 라우트(`/checkout`) 본문을 렌더.
 * 3. 브랜드 톤은 공유하므로 배경/타이포는 랜딩과 동일한 theme 토큰을 사용.
 *
 * Props: 없음 (React Router 의 layout route 로 사용)
 *
 * Example usage:
 * <Route element={ <CheckoutLayout /> }>
 *   <Route path="/checkout" element={ <CheckoutPage /> } />
 * </Route>
 */
export function CheckoutLayout() {
  return (
    <Box
      sx={ {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'background.default',
      } }
    >
      <Box
        component="header"
        sx={ {
          position: 'sticky',
          top: 0,
          zIndex: 'appBar',
          height: 64,
          px: { xs: 3, sm: 4, md: 6, lg: 8 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid',
          borderColor: 'divider',
          backgroundColor: 'background.paper',
        } }
      >
        <Typography
          component={ Link }
          to="/"
          variant="overline"
          sx={ {
            color: 'text.primary',
            textDecoration: 'none',
            letterSpacing: '0.22em',
            fontWeight: 700,
            fontSize: '0.78rem',
          } }
        >
          Lumenstate
        </Typography>
      </Box>

      <Box component="main" sx={ { flex: 1, display: 'flex', flexDirection: 'column' } }>
        <Outlet />
      </Box>
    </Box>
  );
}

export default CheckoutLayout;
