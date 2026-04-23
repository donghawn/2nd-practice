import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useCart } from '../../app/CartProvider';
import { PRODUCT_OPTIONS } from '../../data/products';

/** 옵션 value → label 역인덱싱 — CartDrawer 와 동일 로직 */
function lookupOptionLabel(groupKey, value) {
  const group = PRODUCT_OPTIONS[groupKey];
  if (!group) return value;
  const found = group.find((o) => o.value === value);
  return found ? found.label : value;
}

function formatOptionsSummary(options = {}) {
  return Object.entries(options)
    .map(([k, v]) => lookupOptionLabel(k, v))
    .filter(Boolean)
    .join(' · ');
}

/**
 * OrderSummary 컴포넌트
 *
 * 체크아웃 우측 주문 요약 패널. UX 문서 시나리오 3 의 "지금 사는 것이
 * 무엇인지 내내 확인 가능" 을 구현한다. 상위 레이아웃에서 sticky 로 감싸면
 * 폼 스크롤 중에도 요약이 따라붙는다.
 *
 * 동작 방식:
 * 1. `useCart()` 의 items / totalCount 를 그대로 구독.
 * 2. 각 라인은 썸네일 + 제품명 + 옵션 요약 + Qty × n 으로 표시 (CartDrawer 와
 *    동일 정보 구조, 인터랙션은 없음).
 * 3. 금액 체계는 브랜드 특성상 표시하지 않는다 — "Shipping: calculated at
 *    next step" 한 줄만 두어 톤을 유지한다.
 *
 * Props:
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <OrderSummary sx={ { position: 'sticky', top: 88 } } />
 */
export function OrderSummary({ sx }) {
  const { items, totalCount } = useCart();

  return (
    <Box
      sx={ {
        width: '100%',
        p: { xs: 3, md: 4 },
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        ...sx,
      } }
    >
      <Typography
        variant="overline"
        sx={ {
          display: 'block',
          mb: 2,
          color: 'text.secondary',
          letterSpacing: '0.14em',
          fontWeight: 600,
        } }
      >
        Order { totalCount > 0 && `(${totalCount})` }
      </Typography>

      { items.length === 0 ? (
        <Typography variant="body2" sx={ { color: 'text.secondary', py: 2 } }>
          Your cart is empty.
        </Typography>
      ) : (
        <Stack divider={ <Divider /> } spacing={ 0 }>
          { items.map((item) => (
            <Box
              key={ item.lineId }
              sx={ {
                display: 'grid',
                gridTemplateColumns: '56px 1fr auto',
                gap: 2,
                py: 2,
                alignItems: 'flex-start',
              } }
            >
              <Box
                sx={ {
                  width: 56,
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
                  variant="body2"
                  sx={ {
                    fontWeight: 600,
                    color: 'text.primary',
                    mb: 0.25,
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
                    letterSpacing: '0.02em',
                  } }
                >
                  { formatOptionsSummary(item.options) }
                </Typography>
              </Box>

              <Typography
                variant="caption"
                sx={ {
                  color: 'text.secondary',
                  fontVariantNumeric: 'tabular-nums',
                  alignSelf: 'center',
                } }
              >
                × { item.quantity }
              </Typography>
            </Box>
          )) }
        </Stack>
      ) }

      <Divider sx={ { my: 2 } } />
      <Box
        sx={ {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: 2,
        } }
      >
        <Typography
          variant="overline"
          sx={ { color: 'text.secondary', letterSpacing: '0.12em' } }
        >
          Shipping
        </Typography>
        <Typography variant="body2" sx={ { color: 'text.primary' } }>
          Calculated at next step
        </Typography>
      </Box>
    </Box>
  );
}

export default OrderSummary;
