import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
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
 * 타입 탭으로 제품을 필터링하고 ProductGrid를 화면 폭 전체에 채우는 카탈로그
 * 템플릿. 데스크탑(md 이상)은 좌측 sticky aside(asideSize) + 우측 main(나머지)
 * 의 2-컬럼 풀 폭 그리드, 모바일(md 미만)은 상단 horizontal scrollable tab +
 * 하단 그리드로 자동 전환된다. 좌우 빈 미러 컬럼이 없어 부모 컨테이너의 폭을
 * 그대로 사용한다 (페이지 좌우 패딩은 부모 측 책임).
 *
 * 동작 흐름:
 * 1. `products`에서 고유 `type`을 추출해 `All` + 각 타입으로 탭 구성
 * 2. 선택된 타입에 따라 products를 필터링해 ProductGrid에 전달
 * 3. `timeValue`는 그리드 전체에 동일하게 전달되어 낮/밤 블렌드가 동시에 흐른다
 * 4. 반응형: md 이상은 좌측 vertical tab(sticky) 2-컬럼, md 미만은 상단 horizontal tab(scrollable) 스택
 *
 * Props:
 * @param {Array} products - 제품 배열. 각 아이템은 { id, title, images, type, lux, kelvin } [Required]
 * @param {number} timeValue - 0(낮)~1(밤) 직접 지정. 생략 시 하위 ProductCard 가 전역 타임라인 자동 구독 [Optional]
 * @param {string} initialType - 초기 선택 타입. 'all' 또는 제품 type 값 [Optional, 기본값: 'all']
 * @param {object} typeLabels - 타입별 표시 라벨 매핑. 예: { ceiling: 'Ceiling' } [Optional]
 * @param {string} allLabel - 전체 탭 라벨 [Optional, 기본값: 'All']
 * @param {object} gridColumns - ProductGrid 컬럼 수 설정 [Optional]
 * @param {number} gridSpacing - ProductGrid 간격 [Optional, 기본값: 3]
 * @param {number} asideSize - 좌측 aside 컬럼 크기 (1-6, md 이상에서 적용) [Optional, 기본값: 2]
 * @param {number} columnSpacing - aside 와 main 사이 그리드 spacing (MUI Grid spacing 단위) [Optional, 기본값: 4]
 * @param {number} stickyTop - 좌측 aside sticky 위치 (px) [Optional, 기본값: 88]
 * @param {string} title - 쇼케이스 상단 제목 (그리드 위쪽 중앙 정렬) [Optional]
 * @param {string} description - 제목 아래 한 줄 설명 (중앙 정렬) [Optional]
 * @param {function} onProductClick - 제품 클릭 핸들러 (product 객체 인자로 전달) [Optional]
 * @param {function} onTypeChange - 타입 변경 핸들러 (type 문자열 인자로 전달) [Optional]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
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
  timeValue,
  initialType = 'all',
  typeLabels,
  allLabel = 'All',
  gridColumns,
  gridSpacing = 3,
  asideSize = 2,
  columnSpacing = 2,
  stickyTop = 88,
  title,
  description,
  onProductClick,
  onTypeChange,
  sx,
}) {
  const [selectedType, setSelectedType] = useState(initialType);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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

  const verticalTabsSx = {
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
  };

  const horizontalTabsSx = {
    minHeight: 36,
    '& .MuiTabs-indicator': {
      bottom: 0,
      top: 'auto',
      height: 6,
      backgroundColor: 'transparent',
      transition: 'left 300ms cubic-bezier(0.4, 0, 0.2, 1), width 300ms cubic-bezier(0.4, 0, 0.2, 1)',
      '&::before': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 6,
        height: 6,
        borderRadius: '50%',
        backgroundColor: 'text.primary',
      },
    },
    '& .MuiTab-root': {
      textTransform: 'none',
      minHeight: 36,
      px: 1.5,
      py: 0.5,
      fontSize: '0.8125rem',
      fontWeight: 500,
      letterSpacing: '0.02em',
      color: 'text.secondary',
    },
    '& .MuiTab-root.Mui-selected': {
      color: 'text.primary',
      fontWeight: 600,
    },
  };

  const aside = (
    <Box>
      <Typography
        variant="overline"
        sx={ {
          display: 'block',
          mb: { xs: 0.5, md: 1.5 },
          color: 'text.secondary',
          letterSpacing: '0.12em',
        } }
      >
        Type
      </Typography>
      <Tabs
        orientation={ isMobile ? 'horizontal' : 'vertical' }
        variant={ isMobile ? 'scrollable' : 'standard' }
        scrollButtons={ false }
        allowScrollButtonsMobile
        value={ selectedType }
        onChange={ handleChange }
        aria-label="product type filter"
        sx={ isMobile ? horizontalTabsSx : verticalTabsSx }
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
    <Box sx={ { width: '100%', ...sx } }>
      { (title || description) && (
        <Box sx={ { textAlign: 'center', mb: { xs: 4, md: 6 } } }>
          { title && (
            <Typography
              variant="h5"
              sx={ { fontWeight: 600, letterSpacing: '-0.01em' } }
            >
              { title }
            </Typography>
          ) }
          { description && (
            <Typography
              variant="body1"
              sx={ { mt: 1, color: 'text.secondary' } }
            >
              { description }
            </Typography>
          ) }
        </Box>
      ) }
      <Grid container spacing={ columnSpacing }>
        {/* 좌측 aside (md 이상은 sticky, 모바일은 상단 스택) */}
        <Grid size={ { xs: 12, md: asideSize } }>
          <Box
            sx={ {
              position: { md: 'sticky' },
              top: { md: stickyTop },
              alignSelf: 'flex-start',
            } }
          >
            { aside }
          </Box>
        </Grid>
        {/* 우측 main — 화면 폭 전체에서 aside 를 뺀 나머지를 그대로 차지 */}
        <Grid size={ { xs: 12, md: 12 - asideSize } }>
          <ProductGrid
            products={ filteredProducts }
            timeValue={ timeValue }
            columns={ gridColumns }
            spacing={ gridSpacing }
            onProductClick={ onProductClick }
          />
        </Grid>
      </Grid>
    </Box>
  );
}

export default ProductShowcase;
