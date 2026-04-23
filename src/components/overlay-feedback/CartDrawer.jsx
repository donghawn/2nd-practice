import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { X } from 'lucide-react';
import { useCart } from '../../app/CartProvider';
import { PRODUCT_OPTIONS } from '../../data/products';
import { QuantityStepper } from '../input/QuantityStepper';

/**
 * 옵션 value → 사람 읽기용 label 매핑.
 * items 는 value 만 저장하므로, 표시 시 PRODUCT_OPTIONS 에서 label 을 역인덱싱한다.
 */
function lookupOptionLabel(groupKey, value) {
  const group = PRODUCT_OPTIONS[groupKey];
  if (!group) return value;
  const found = group.find((o) => o.value === value);
  return found ? found.label : value;
}

/**
 * 옵션 맵을 한 줄 요약 문자열로 변환.
 * 예: { glassFinish: 'clear', hardware: 'matte-black' }
 *   → 'Clear · Matte Black'
 */
function formatOptionsSummary(options = {}) {
  return Object.entries(options)
    .map(([k, v]) => lookupOptionLabel(k, v))
    .filter(Boolean)
    .join(' · ');
}

/**
 * CartDrawer 컴포넌트
 *
 * 우측에서 조용히 올라오는 장바구니 패널. 제품 상세의 "담기" 직후 모달이
 * 아니라 이 Drawer 가 열리고, 닫으면 원래 있던 곳으로 돌아간다 (Immanence).
 * 세션을 넘어서도 items 는 CartProvider 가 localStorage 에 유지한다.
 *
 * 동작 방식:
 * 1. `useCart()` 로 items / isDrawerOpen / 액션 집합을 구독.
 * 2. Drawer 는 MUI `anchor="right"` + `ModalProps.keepMounted` 로 첫 마운트 이후
 *    재마운트 비용을 줄인다.
 * 3. 각 라인은 썸네일(낮 이미지 사용) + 제품명 + 옵션 요약 + QuantityStepper +
 *    Remove 버튼으로 구성된다. 수량 변경은 즉시 반영.
 * 4. Checkout 버튼은 Phase 4 에서 `/checkout` 라우트와 연결될 자리. 현재는
 *    `onCheckout` prop 을 주지 않으면 disabled 처럼 취급한다.
 * 5. 모든 스타일은 sx 토큰(common.black / text.secondary / divider)을 사용.
 *
 * Props:
 * @param {function} onCheckout - 체크아웃 버튼 클릭 핸들러 [Optional]
 * @param {number} width - Drawer 너비 (px). 화면 폭이 좁으면 100% [Optional, 기본값: 400]
 *
 * Example usage:
 * // App.jsx 안에서 한 번만 마운트
 * <CartDrawer onCheckout={ () => navigate('/checkout') } />
 */
export function CartDrawer({ onCheckout, width = 400 }) {
  const {
    items,
    totalCount,
    isDrawerOpen,
    closeDrawer,
    removeItem,
    setQuantity,
  } = useCart();

  const isEmpty = items.length === 0;

  return (
    <Drawer
      anchor="right"
      open={ isDrawerOpen }
      onClose={ closeDrawer }
      ModalProps={ { keepMounted: true } }
      sx={ {
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: width },
          boxSizing: 'border-box',
          backgroundColor: 'background.paper',
        },
      } }
    >
      <Box
        sx={ {
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        } }
      >
        {/* Header */}
        <Box
          sx={ {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            py: 2.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
          } }
        >
          <Typography
            variant="overline"
            sx={ {
              letterSpacing: '0.14em',
              fontWeight: 600,
              color: 'text.primary',
            } }
          >
            Cart { totalCount > 0 && `(${totalCount})` }
          </Typography>
          <IconButton
            onClick={ closeDrawer }
            size="small"
            aria-label="Close cart"
            sx={ { color: 'text.primary' } }
          >
            <X size={ 18 } />
          </IconButton>
        </Box>

        {/* Items */}
        <Box
          sx={ {
            flex: 1,
            overflow: 'auto',
            px: 3,
            py: 2,
          } }
        >
          { isEmpty ? (
            <Box
              sx={ {
                height: '100%',
                minHeight: 200,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
              } }
            >
              <Typography variant="body2" sx={ { color: 'text.secondary' } }>
                Your cart is empty.
              </Typography>
            </Box>
          ) : (
            <Stack divider={ <Divider /> } spacing={ 0 }>
              { items.map((item) => (
                <Box
                  key={ item.lineId }
                  sx={ {
                    display: 'grid',
                    gridTemplateColumns: '72px 1fr',
                    gap: 2,
                    py: 2,
                    alignItems: 'flex-start',
                  } }
                >
                  <Box
                    sx={ {
                      width: 72,
                      aspectRatio: '1/1',
                      overflow: 'hidden',
                      backgroundColor: 'grey.100',
                    } }
                  >
                    { item.image && (
                      <Box
                        component="img"
                        src={ item.image }
                        alt={ item.title }
                        sx={ {
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        } }
                      />
                    ) }
                  </Box>

                  <Box sx={ { minWidth: 0 } }>
                    <Typography
                      variant="subtitle2"
                      sx={ {
                        fontWeight: 600,
                        color: 'text.primary',
                        mb: 0.5,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      } }
                    >
                      { item.title }
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={ {
                        display: 'block',
                        color: 'text.secondary',
                        mb: 1,
                        letterSpacing: '0.02em',
                      } }
                    >
                      { formatOptionsSummary(item.options) }
                    </Typography>
                    <Box
                      sx={ {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                      } }
                    >
                      <QuantityStepper
                        value={ item.quantity }
                        onChange={ (next) => setQuantity(item.lineId, next) }
                      />
                      <Button
                        onClick={ () => removeItem(item.lineId) }
                        size="small"
                        sx={ {
                          minWidth: 0,
                          px: 1,
                          color: 'text.secondary',
                          textTransform: 'none',
                          fontSize: '0.75rem',
                          letterSpacing: '0.04em',
                          '&:hover': {
                            color: 'text.primary',
                            backgroundColor: 'transparent',
                          },
                        } }
                      >
                        Remove
                      </Button>
                    </Box>
                  </Box>
                </Box>
              )) }
            </Stack>
          ) }
        </Box>

        {/* Footer */}
        <Box
          sx={ {
            px: 3,
            py: 2.5,
            borderTop: '1px solid',
            borderColor: 'divider',
          } }
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={ isEmpty || !onCheckout }
            onClick={ onCheckout }
            sx={ {
              minHeight: 48,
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
              '&.Mui-disabled': {
                backgroundColor: 'grey.300',
                color: 'common.white',
              },
            } }
          >
            Checkout
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}

export default CartDrawer;
