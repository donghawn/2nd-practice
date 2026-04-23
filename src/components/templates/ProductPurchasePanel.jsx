import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { OptionGroup } from '../input/OptionGroup';
import { QuantityStepper } from '../input/QuantityStepper';

/**
 * ProductPurchasePanel 컴포넌트
 *
 * 제품 상세의 우측 구매 영역. 메타(품번·리드타임·배송) → 타이틀/설명 →
 * 옵션(Glass/Hardware/Height) → 수량 → 담기 액션을 세로 스택으로 정렬한다.
 * 데스크탑에서는 상위 레이아웃이 sticky 를 걸어 스크롤에 따라붙는다.
 *
 * 동작 방식:
 * 1. 옵션/수량 상태는 상위(페이지)에서 소유. 본 컴포넌트는 값과 setter 만
 *    받아 프리젠테이션만 담당한다.
 * 2. `optionDefs` 는 `{ key, label, options }` 의 배열로 받아 그대로 순서대로
 *    `OptionGroup` 으로 렌더한다 → 나중에 옵션 종류가 바뀌어도 이 컴포넌트는
 *    수정 불필요.
 * 3. `onAddToCart` 는 현재 `{ selected, quantity }` 를 인자로 호출된다.
 *    상위에서 Cart 쪽으로 연결.
 *
 * Props:
 * @param {string} title - 제품명 [Required]
 * @param {string} description - 제품 설명 (본문) [Optional]
 * @param {string} type - 제품 타입 라벨 (Chip 으로 표시) [Optional]
 * @param {string} productCode - 품번 [Optional]
 * @param {string} leadTime - 리드타임 (예: '2-3 weeks') [Optional]
 * @param {string} shipping - 배송 (예: 'Worldwide shipping') [Optional]
 * @param {Array} optionDefs - 옵션 정의 배열 [{ key, label, options: [{value, label}] }] [Required]
 * @param {object} selected - { [key]: value } 형태의 현재 선택값 맵 [Required]
 * @param {function} onOptionChange - 옵션 변경 핸들러 (key, value) => void [Required]
 * @param {number} quantity - 수량 [Required]
 * @param {function} onQuantityChange - 수량 변경 핸들러 (next:number) => void [Required]
 * @param {function} onAddToCart - 담기 버튼 클릭 핸들러 ({ selected, quantity }) => void [Optional]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductPurchasePanel
 *   title={ product.title }
 *   description={ product.description }
 *   optionDefs={ optionDefs }
 *   selected={ selected }
 *   onOptionChange={ handleOptionChange }
 *   quantity={ qty }
 *   onQuantityChange={ setQty }
 *   onAddToCart={ handleAdd }
 * />
 */
export function ProductPurchasePanel({
  title,
  description,
  type,
  productCode,
  leadTime,
  shipping,
  optionDefs = [],
  selected = {},
  onOptionChange,
  quantity,
  onQuantityChange,
  onAddToCart,
  sx,
}) {
  const metaEntries = [
    productCode && { label: 'Code', value: productCode },
    leadTime && { label: 'Lead time', value: leadTime },
    shipping && { label: 'Shipping', value: shipping },
  ].filter(Boolean);

  const handleAdd = () => {
    onAddToCart?.({ selected, quantity });
  };

  return (
    <Box sx={ { width: '100%', ...sx } }>
      { type && (
        <Chip
          label={ type }
          size="small"
          sx={ {
            mb: 2,
            height: 20,
            fontSize: '0.68rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            borderRadius: 0.5,
            backgroundColor: 'common.black',
            color: 'common.white',
          } }
        />
      ) }

      <Typography
        variant="h4"
        sx={ {
          fontWeight: 600,
          letterSpacing: '-0.01em',
          lineHeight: 1.15,
          mb: 2,
        } }
      >
        { title }
      </Typography>

      { description && (
        <Typography
          variant="body1"
          sx={ {
            color: 'text.secondary',
            lineHeight: 1.7,
            mb: 3,
          } }
        >
          { description }
        </Typography>
      ) }

      { metaEntries.length > 0 && (
        <Box sx={ { mb: 4 } }>
          <Divider sx={ { mb: 2 } } />
          <Stack spacing={ 0.75 }>
            { metaEntries.map((entry) => (
              <Box
                key={ entry.label }
                sx={ {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 2,
                } }
              >
                <Typography
                  variant="overline"
                  sx={ {
                    color: 'text.secondary',
                    letterSpacing: '0.12em',
                    lineHeight: 1.5,
                  } }
                >
                  { entry.label }
                </Typography>
                <Typography
                  variant="body2"
                  sx={ {
                    color: 'text.primary',
                    fontWeight: 500,
                    letterSpacing: '0.01em',
                  } }
                >
                  { entry.value }
                </Typography>
              </Box>
            )) }
          </Stack>
          <Divider sx={ { mt: 2 } } />
        </Box>
      ) }

      <Stack spacing={ 3 } sx={ { mb: 4 } }>
        { optionDefs.map((def) => (
          <OptionGroup
            key={ def.key }
            label={ def.label }
            name={ def.key }
            options={ def.options }
            value={ selected[def.key] }
            onChange={ (v) => onOptionChange?.(def.key, v) }
          />
        )) }
      </Stack>

      <Box
        sx={ {
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'stretch',
        } }
      >
        <QuantityStepper
          value={ quantity }
          onChange={ onQuantityChange }
        />
        <Button
          variant="contained"
          size="large"
          onClick={ handleAdd }
          sx={ {
            flex: 1,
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
          } }
        >
          Add to cart
        </Button>
      </Box>
    </Box>
  );
}

export default ProductPurchasePanel;
