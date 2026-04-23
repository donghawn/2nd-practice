import { forwardRef, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { useCart } from '../../app/CartProvider';
import { products as defaultProducts, PRODUCT_OPTIONS } from '../../data/products';
import { SectionContainer } from '../container/SectionContainer';
import { ProductHeroSection } from '../templates/ProductHeroSection';
import { ProductInfoSection } from '../templates/ProductInfoSection';

/**
 * 상세 페이지의 중앙 고정 최대 폭 — 랜딩(full-bleed)보다 명확히 좁은 편집
 * 지면 느낌을 주기 위한 값. 반응형 px 와 합쳐 large 뷰포트에서 시선이 가운데로
 * 모인다.
 */
const CONTENT_MAX_WIDTH = 1024;

/**
 * 옵션 정의 — `PRODUCT_OPTIONS` 키를 UI 순서대로 나열.
 * 이 배열의 순서가 화면상 옵션 그룹의 위→아래 순서가 된다.
 */
const OPTION_DEFS = [
  { key: 'glassFinish', label: 'Glass', options: PRODUCT_OPTIONS.glassFinish },
  { key: 'hardware', label: 'Hardware', options: PRODUCT_OPTIONS.hardware },
  { key: 'height', label: 'Height', options: PRODUCT_OPTIONS.height },
];

/**
 * OPTION_DEFS 로부터 "각 그룹의 첫 옵션" 을 기본 선택으로 만든다.
 */
function getDefaultSelection() {
  return OPTION_DEFS.reduce((acc, def) => {
    acc[def.key] = def.options[0]?.value;
    return acc;
  }, {});
}

/**
 * ProductDetailPage 컴포넌트
 *
 * Lumenstate 제품 상세 페이지. `/product/:id` 라우트에 마운트된다.
 * 상단 `ProductHeroSection` (시간 블렌딩 갤러리 + sticky 구매 패널) +
 * 하단 `ProductInfoSection` (설명/스펙 탭) 의 2-섹션 합성.
 *
 * 동작 흐름:
 * 1. `useParams().id` 로부터 제품을 조회. 미존재 시 `<Navigate to="/" replace />`
 *    로 랜딩으로 복귀.
 * 2. 스크롤 상단 이동 / 뒤로가기 복원은 App 루트의 `useScrollRestoration()` 이
 *    담당한다. 본 페이지는 자체 scrollTo 를 수행하지 않는다.
 * 3. 옵션/수량은 페이지-로컬 state 로 소유. UX 문서 데이터 모델의
 *    "선택된 옵션 = 페이지 단위" 와 일치.
 * 4. `onAddToCart` 는 `useCart()` 의 `addItem` 으로 라인을 push 하고 즉시
 *    `openDrawer()` 를 호출한다 — 결제 페이지 강제 이동 없이 "조용히 올라오는
 *    패널" 로만 확인 (UX 문서 시나리오 2).
 * 5. 레이아웃은 `SectionContainer` 로 감싸 `CONTENT_MAX_WIDTH` 로 중앙 정렬
 *    된다 — 랜딩의 full-bleed 와 대비되는 "좁은 편집 지면" 느낌.
 *
 * Props:
 * @param {Array} products - 제품 배열 override [Optional, 기본값: data/products]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <Route path="/product/:id" element={ <ProductDetailPage /> } />
 */
const ProductDetailPage = forwardRef(function ProductDetailPage({
  products = defaultProducts,
  sx,
}, ref) {
  const { id } = useParams();
  const productId = Number(id);
  const { addItem, openDrawer } = useCart();

  const product = useMemo(
    () => products.find((p) => p.id === productId),
    [products, productId],
  );

  const [selected, setSelected] = useState(getDefaultSelection);
  const [quantity, setQuantity] = useState(1);
  const [lastProductId, setLastProductId] = useState(productId);

  /**
   * 제품이 바뀌면 선택 옵션/수량을 기본값으로 리셋.
   * React 공식 권장대로 effect 대신 render 중 동기 조정으로 처리 — 같은 렌더에
   * setState 가 적용된다.
   */
  if (lastProductId !== productId) {
    setLastProductId(productId);
    setSelected(getDefaultSelection());
    setQuantity(1);
  }

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const handleOptionChange = (key, value) => {
    setSelected((prev) => ({ ...prev, [key]: value }));
  };

  const handleAddToCart = ({ selected: selectedOptions, quantity: qty }) => {
    addItem({
      productId: product.id,
      title: product.title,
      image: product.images?.[0],
      options: selectedOptions,
      quantity: qty,
    });
    openDrawer();
  };

  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      <SectionContainer
        sx={ {
          maxWidth: CONTENT_MAX_WIDTH,
          mx: 'auto',
          px: { xs: 3, sm: 4, md: 5 },
          py: { xs: 4, md: 8 },
        } }
      >
        <ProductHeroSection
          product={ product }
          optionDefs={ OPTION_DEFS }
          selected={ selected }
          onOptionChange={ handleOptionChange }
          quantity={ quantity }
          onQuantityChange={ setQuantity }
          onAddToCart={ handleAddToCart }
        />
      </SectionContainer>
      <SectionContainer
        sx={ {
          maxWidth: CONTENT_MAX_WIDTH,
          mx: 'auto',
          px: { xs: 3, sm: 4, md: 5 },
          py: { xs: 2, md: 4 },
          pb: { xs: 8, md: 12 },
        } }
      >
        <ProductInfoSection product={ product } />
      </SectionContainer>
    </Box>
  );
});

export { ProductDetailPage };
export default ProductDetailPage;
