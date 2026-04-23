import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import StickyAsideCenterLayout from '../layout/StickyAsideCenterLayout';
import { ProductGrid } from './ProductGrid';

/** 제품 타입 라벨 (내부 소문자 → 표시용 Capitalized) */
const DEFAULT_TYPE_LABELS = {
  ceiling: 'Ceiling',
  stand: 'Stand',
  wall: 'Wall',
  desk: 'Desk',
};

/**
 * products 배열에서 고유한 type 값을 등장 순서대로 수집.
 * @param {Array} products
 * @returns {string[]}
 */
function extractTypes(products) {
  const seen = new Set();
  const order = [];
  products.forEach((p) => {
    if (p?.type && !seen.has(p.type)) {
      seen.add(p.type);
      order.push(p.type);
    }
  });
  return order;
}

/**
 * ProductShowcase 컴포넌트
 *
 * 좌측 vertical tab으로 제품 타입을 필터링하고, 중앙에 ProductGrid를 배치한
 * 카탈로그 템플릿. 레이아웃은 `StickyAsideCenterLayout`을 사용해 좌측 필터가
 * sticky로 고정되고 그리드가 페이지 시각적 정중앙에 오도록 한다.
 *
 * 동작 흐름:
 * 1. `products`에서 고유 `type`을 추출해 `All` + 각 타입으로 탭 구성
 * 2. 선택된 타입에 따라 products를 필터링해 ProductGrid에 전달
 * 3. `timeValue`는 그리드 전체에 동일하게 전달되어 낮/밤 블렌드가 동시에 흐른다
 *
 * Props:
 * @param {Array} products - 제품 배열. 각 아이템은 { id, title, images, type, lux, kelvin } [Required]
 * @param {number} timeValue - 0(낮)~1(밤) 사이의 전역 시간 값 [Optional, 기본값: 0]
 * @param {string} initialType - 초기 선택 타입. 'all' 또는 제품 type 값 [Optional, 기본값: 'all']
 * @param {object} typeLabels - 타입별 표시 라벨 매핑. 예: { ceiling: 'Ceiling' } [Optional]
 * @param {string} allLabel - 전체 탭 라벨 [Optional, 기본값: 'All']
 * @param {object} gridColumns - ProductGrid 컬럼 수 설정 [Optional]
 * @param {number} gridSpacing - ProductGrid 간격 [Optional, 기본값: 3]
 * @param {number} centerSize - 중앙 콘텐츠 그리드 크기 (1-12) [Optional, 기본값: 9]
 * @param {number} stickyTop - 좌측 aside sticky 위치 (px) [Optional, 기본값: 88]
 * @param {string} title - 쇼케이스 상단 제목 [Optional]
 * @param {function} onProductClick - 제품 클릭 핸들러 (product 객체 인자로 전달) [Optional]
 * @param {function} onTypeChange - 타입 변경 핸들러 (type 문자열 인자로 전달) [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductShowcase
 *   products={products}
 *   timeValue={globalTime}
 *   onProductClick={(product) => navigate(`/product/${product.id}`)}
 * />
 */
export function ProductShowcase({
  products,
  timeValue = 0,
  initialType = 'all',
  typeLabels,
  allLabel = 'All',
  gridColumns,
  gridSpacing = 3,
  centerSize = 9,
  stickyTop = 88,
  title,
  onProductClick,
  onTypeChange,
  sx,
}) {
  const [selectedType, setSelectedType] = useState(initialType);

  const types = useMemo(() => extractTypes(products), [products]);

  const mergedLabels = { ...DEFAULT_TYPE_LABELS, ...typeLabels };

  const filteredProducts = useMemo(() => {
    if (selectedType === 'all') return products;
    return products.filter((p) => p.type === selectedType);
  }, [products, selectedType]);

  const handleChange = (_, newValue) => {
    setSelectedType(newValue);
    if (onTypeChange) onTypeChange(newValue);
  };

  const aside = (
    <Box>
      <Typography
        variant="overline"
        sx={ {
          display: 'block',
          mb: 1.5,
          color: 'text.secondary',
          letterSpacing: '0.12em',
        } }
      >
        Type
      </Typography>
      <Tabs
        orientation="vertical"
        value={ selectedType }
        onChange={ handleChange }
        aria-label="product type filter"
        sx={ {
          '& .MuiTabs-indicator': {
            left: 0,
            right: 'auto',
            width: 6,
            backgroundColor: 'transparent',
            transition: 'top 300ms cubic-bezier(0.4, 0, 0.2, 1), height 300ms cubic-bezier(0.4, 0, 0.2, 1)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: '50%',
              left: 0,
              transform: 'translateY(-50%)',
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: 'text.primary',
            },
          },
          '& .MuiTab-root': {
            alignItems: 'flex-start',
            textAlign: 'left',
            textTransform: 'none',
            minHeight: 28,
            pl: 2,
            pr: 1,
            py: 0.25,
            fontSize: '0.8125rem',
            fontWeight: 500,
            letterSpacing: '0.02em',
            color: 'text.secondary',
          },
          '& .MuiTab-root.Mui-selected': {
            color: 'text.primary',
            fontWeight: 600,
          },
        } }
      >
        <Tab value="all" label={ allLabel } />
        { types.map((t) => (
          <Tab
            key={ t }
            value={ t }
            label={ mergedLabels[t] ?? t.charAt(0).toUpperCase() + t.slice(1) }
          />
        )) }
      </Tabs>
    </Box>
  );

  return (
    <StickyAsideCenterLayout
      aside={ aside }
      centerSize={ centerSize }
      stickyTop={ stickyTop }
      sx={ sx }
    >
      { title && (
        <Typography
          variant="h5"
          sx={ { fontWeight: 600, mb: 3, letterSpacing: '-0.01em' } }
        >
          { title }
        </Typography>
      ) }
      <ProductGrid
        products={ filteredProducts }
        timeValue={ timeValue }
        columns={ gridColumns }
        spacing={ gridSpacing }
        onProductClick={ onProductClick }
      />
    </StickyAsideCenterLayout>
  );
}

export default ProductShowcase;
