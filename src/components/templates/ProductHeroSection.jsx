import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { ProductGallery } from './ProductGallery';
import { ProductPurchasePanel } from './ProductPurchasePanel';

/**
 * ProductHeroSection 컴포넌트
 *
 * 제품 상세 페이지 상단의 2-컬럼 히어로. 좌측은 시간 블렌딩 기반
 * `ProductGallery`, 우측은 sticky `ProductPurchasePanel` 이다. 데스크탑에서는
 * 7:5 비율의 2-컬럼, `md` 미만에서는 세로 스택으로 자연 전환된다.
 *
 * 동작 방식:
 * 1. 좌/우 컬럼은 `MUI Grid` 의 `size={{ xs: 12, md: 7|5 }}` 로 분할한다.
 * 2. 우측은 `position: sticky; top: stickyTop` 으로 스크롤 중에도 구매 패널이
 *    시야에 남는다. 모바일에서는 sticky 가 풀린다.
 * 3. 상태(옵션/수량) 는 상위(페이지)에서 소유하므로 본 컴포넌트는 값과 setter
 *    만 연결한다. 이 구분 덕에 페이지가 장바구니/네비게이션까지 결합하기 쉽다.
 * 4. 페이지 가장자리 여백(px)/섹션 간격(py) 은 페이지 측 Container 가 담당
 *    하므로 본 섹션은 순수 콘텐츠 폭만 채운다.
 * 5. `description` 은 하단 ProductInfoSection 에서 Description/Specifications
 *    통합 블록으로 다시 노출되므로, 우측 구매 패널에는 전달하지 않는다
 *    (중복 방지).
 *
 * Props:
 * @param {object} product - 제품 객체. { id, title, description, type, images } [Required]
 * @param {Array} optionDefs - 옵션 정의 [{ key, label, options }] [Required]
 * @param {object} selected - 현재 선택 옵션 맵 [Required]
 * @param {function} onOptionChange - 옵션 변경 핸들러 (key, value) => void [Required]
 * @param {number} quantity - 수량 [Required]
 * @param {function} onQuantityChange - 수량 변경 핸들러 [Required]
 * @param {function} onAddToCart - 담기 핸들러 ({ selected, quantity }) => void [Optional]
 * @param {number} stickyTop - 우측 패널 sticky 오프셋 (px) [Optional, 기본값: 88]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductHeroSection
 *   product={ product }
 *   optionDefs={ optionDefs }
 *   selected={ selected }
 *   onOptionChange={ handleOptionChange }
 *   quantity={ qty }
 *   onQuantityChange={ setQty }
 *   onAddToCart={ handleAddToCart }
 * />
 */
export function ProductHeroSection({
  product,
  optionDefs,
  selected,
  onOptionChange,
  quantity,
  onQuantityChange,
  onAddToCart,
  stickyTop = 88,
  sx,
}) {
  if (!product) return null;

  const productCode = `VDL-${String(product.id).padStart(4, '0')}`;
  const leadTime = '2-3 weeks';
  const shipping = 'Worldwide';

  return (
    <Box component="section" sx={ { width: '100%', ...sx } }>
      <Grid container spacing={ { xs: 4, md: 6 } }>
        <Grid size={ { xs: 12, md: 7 } }>
          <ProductGallery
            images={ product.images }
            alt={ product.title }
            sharedId={ `product-${product.id}` }
          />
        </Grid>
        <Grid size={ { xs: 12, md: 5 } }>
          <Box
            sx={ {
              position: { md: 'sticky' },
              top: { md: stickyTop },
              alignSelf: 'flex-start',
            } }
          >
            <ProductPurchasePanel
              title={ product.title }
              type={ product.type }
              productCode={ productCode }
              leadTime={ leadTime }
              shipping={ shipping }
              optionDefs={ optionDefs }
              selected={ selected }
              onOptionChange={ onOptionChange }
              quantity={ quantity }
              onQuantityChange={ onQuantityChange }
              onAddToCart={ onAddToCart }
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ProductHeroSection;
