import { BrowserRouter, Outlet, Routes, Route, useNavigate } from 'react-router-dom';
import { useCart } from './app/CartProvider';
import { AppShell } from './components/layout/AppShell';
import { CheckoutLayout } from './components/layout/CheckoutLayout';
import { FloatingTimelineControl } from './components/navigation/FloatingTimelineControl';
import { CartDrawer } from './components/overlay-feedback/CartDrawer';
import { CheckoutPage } from './components/page/CheckoutPage';
import { LandingPage } from './components/page/LandingPage';
import { ProductDetailPage } from './components/page/ProductDetailPage';
import { useScrollRestoration } from './hooks/useScrollRestoration';

/**
 * 메인(둘러보기) 경로용 레이아웃. AppShell + 전역 CartDrawer +
 * FloatingTimelineControl 을 포함한 "관람 모드" 셸. 자식 라우트는 `<Outlet />`
 * 으로 주입된다.
 */
function MainLayout() {
  const navigate = useNavigate();
  const { closeDrawer } = useCart();

  /**
   * CartDrawer 의 Checkout 버튼. 체크아웃으로 이동하며 드로어는 즉시 닫는다
   * (체크아웃은 격리된 모드라 드로어를 띄워둘 이유가 없음).
   */
  const handleCheckout = () => {
    closeDrawer();
    navigate('/checkout');
  };

  return (
    <>
      <AppShell>
        <Outlet />
      </AppShell>
      <CartDrawer onCheckout={ handleCheckout } />
      <FloatingTimelineControl />
    </>
  );
}

/**
 * BrowserRouter 자식으로 렌더되는 실제 앱 본체. 여기서 `useScrollRestoration()`
 * 을 호출해야 router 훅(useLocation / useNavigationType)이 동작한다.
 *
 * 라우팅 구조 (layout routes):
 * - MainLayout: `/`, `/product/:id` — 관람/상세 모드 (GNB, CartDrawer, Timeline 노출)
 * - CheckoutLayout: `/checkout` — 격리된 결제 모드 (로고만, CartDrawer/Timeline 없음)
 */
function AppContent() {
  useScrollRestoration();

  return (
    <Routes>
      <Route element={ <MainLayout /> }>
        <Route path="/" element={ <LandingPage /> } />
        <Route path="/product/:id" element={ <ProductDetailPage /> } />
      </Route>
      <Route element={ <CheckoutLayout /> }>
        <Route path="/checkout" element={ <CheckoutPage /> } />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
