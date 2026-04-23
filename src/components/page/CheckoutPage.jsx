import { forwardRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useCart } from '../../app/CartProvider';
import { CheckoutForm } from '../templates/CheckoutForm';
import { OrderSummary } from '../templates/OrderSummary';

const INITIAL_VALUES = {
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  address1: '',
  address2: '',
  city: '',
  postalCode: '',
  country: '',
  discount: '',
};

/**
 * ProductDetailPage 와 동일하게 "sticky 상단 오프셋" — CheckoutLayout 의
 * 로고 바(64px) 아래 + 여유(24px).
 */
const STICKY_TOP = 88;

/**
 * CheckoutPage 컴포넌트
 *
 * `/checkout` 라우트에 마운트되는 격리 페이지. CheckoutLayout 안에서만
 * 의미가 있다. 좌 7/12 `CheckoutForm`, 우 5/12 `OrderSummary` (sticky).
 *
 * 동작 흐름:
 * 1. 장바구니가 비어 있으면 `<Navigate to="/" replace />` — 결제할 대상이 없는
 *    상태에서 체크아웃을 머물게 할 이유가 없다.
 * 2. 폼 상태는 페이지-로컬. 서브밋 시 현재는 `clear()` + 홈 복귀로 스텁 처리
 *    (실제 결제 연결은 이후 작업).
 * 3. 스티키 주문 요약은 md 이상에서만 적용, 모바일은 상단 스택.
 *
 * Props:
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <Route element={ <CheckoutLayout /> }>
 *   <Route path="/checkout" element={ <CheckoutPage /> } />
 * </Route>
 */
const CheckoutPage = forwardRef(function CheckoutPage({ sx }, ref) {
  const { items, clear } = useCart();
  const [values, setValues] = useState(INITIAL_VALUES);

  if (items.length === 0) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = () => {
    // TODO: 결제 제공자 연동 지점. 현재는 스텁 — 장바구니 비우고 홈 복귀.
    clear();
    if (typeof window !== 'undefined') {
      window.alert('Thank you for your order. (Payment integration pending.)');
      window.location.assign('/');
    }
  };

  return (
    <Box
      ref={ ref }
      sx={ {
        width: '100%',
        px: { xs: 3, sm: 4, md: 6, lg: 8 },
        py: { xs: 4, md: 8 },
        ...sx,
      } }
    >
      <Box sx={ { maxWidth: 1200, mx: 'auto' } }>
        <Box sx={ { mb: { xs: 4, md: 6 } } }>
          <Typography
            variant="h4"
            sx={ { fontWeight: 600, letterSpacing: '-0.01em' } }
          >
            Checkout
          </Typography>
          <Typography
            variant="body2"
            sx={ { mt: 1, color: 'text.secondary' } }
          >
            Complete your order. You can still return to browsing anytime.
          </Typography>
        </Box>

        <Grid container spacing={ { xs: 4, md: 6 } }>
          <Grid size={ { xs: 12, md: 7 } }>
            <CheckoutForm values={ values } onChange={ handleChange } />

            <Box sx={ { mt: 6 } }>
              <Button
                variant="contained"
                size="large"
                onClick={ handlePlaceOrder }
                sx={ {
                  minHeight: 56,
                  px: 6,
                  borderRadius: 0,
                  textTransform: 'none',
                  letterSpacing: '0.04em',
                  fontWeight: 600,
                  backgroundColor: 'common.black',
                  color: 'common.white',
                  boxShadow: 'none',
                  '&:hover': {
                    backgroundColor: 'common.black',
                    opacity: 0.9,
                    boxShadow: 'none',
                  },
                } }
              >
                Place order
              </Button>
            </Box>
          </Grid>

          <Grid size={ { xs: 12, md: 5 } }>
            <Box
              sx={ {
                position: { md: 'sticky' },
                top: { md: STICKY_TOP },
                alignSelf: 'flex-start',
              } }
            >
              <OrderSummary />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
});

export { CheckoutPage };
export default CheckoutPage;
