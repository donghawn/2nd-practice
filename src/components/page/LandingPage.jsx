import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';
import { useTimeline } from '../../app/TimelineProvider';
import { getTimelineBlend } from '../../styles/themes/createTimelineTheme';
import { content } from '../../data/content';
import { products as defaultProducts } from '../../data/products';
import TopSection from '../templates/TopSection';
import { BrandElevationSection } from '../templates/BrandElevationSection';
import { ProductShowcase } from '../templates/ProductShowcase';

/**
 * `content.hero.moodboard` 를 HeroSection prop 형태로 정리한 디폴트.
 * LandingPage 의 `hero` prop 으로 일부만 override 할 수 있다.
 */
const DEFAULT_HERO = {
  primaryImage: content.hero.moodboard.hero,
  primaryNightImage: content.hero.moodboard.heroNight,
  secondaryImage: content.hero.moodboard.side,
  secondaryNightImage: content.hero.moodboard.sideNight,
  primaryAlt: 'Lumenstate hero moodboard',
  secondaryAlt: content.hero.moodboard.sideAlt,
  title: content.hero.title,
  tagline: content.hero.subtitle,
};

/** BrandValueSection 디폴트 — content.brandValue.features 를 그대로 사용 */
const DEFAULT_BRAND_VALUE = {
  features: content.brandValue.features,
};

/**
 * LandingPage 컴포넌트
 *
 * Lumenstate 랜딩 페이지의 풀 합성. `TopSection` (HeroSection + BrandValueSection)
 * → `BrandElevationSection` → `ProductShowcase` 순으로 세로 결합한다. 페이지 단위
 * 컴포넌트이므로 `components/page/` 아래에 위치한다 (template 들은 page 의 빌딩 블록).
 *
 * 동작 흐름:
 * 1. `useTimeline()` 의 hour 을 `getTimelineBlend(hour)` 로 변환해 timeValue 도출
 * 2. TopSection 의 HeroSection · BrandValueSection 내부 `TimeBlendImage` 들은 훅으로 자동 구독
 * 3. ProductShowcase 도 명시 주입을 생략하면 하위 ProductCard 가 자동 구독하지만, 페이지 내에서 값이 이미 계산되어 있으므로 한 번만 계산해 내려준다 (불필요한 훅 호출 절감)
 * 4. 기본 데이터로 `content.hero`, `content.brandValue.features`, `data/products` 를 사용하며 prop 으로 override 가능
 *
 * Props:
 * @param {object} hero - TopSection 의 hero prop 일부/전체 override [Optional]
 * @param {object} brandValue - TopSection 의 brandValue prop 일부/전체 override [Optional]
 * @param {Array} products - ProductShowcase 에 전달할 제품 배열 [Optional, 기본값: data/products]
 * @param {object} productShowcase - ProductShowcase 추가 props (initialType, gridColumns, onProductClick 등) [Optional]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <LandingPage />
 * <LandingPage productShowcase={ { initialType: 'stand' } } />
 */
const LandingPage = forwardRef(function LandingPage({
  hero,
  brandValue,
  products = defaultProducts,
  productShowcase,
  sx,
}, ref) {
  const { hour } = useTimeline();
  const timeValue = getTimelineBlend(hour);
  const navigate = useNavigate();

  /**
   * 제품 카드 클릭 시 상세로 이동. 상위에서 `productShowcase.onProductClick`
   * 으로 override 하면 그 쪽이 우선한다.
   */
  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      <TopSection
        hero={ { ...DEFAULT_HERO, ...hero } }
        brandValue={ { ...DEFAULT_BRAND_VALUE, ...brandValue } }
      />
      <BrandElevationSection />
      <Box
        component="section"
        sx={ {
          px: { xs: 3, sm: 4, md: 6, lg: 8 },
          py: { xs: 6, md: 10 },
        } }
      >
        <ProductShowcase
          products={ products }
          timeValue={ timeValue }
          title={ content.products.sectionTitle }
          description={ content.products.sectionSubtitle }
          onProductClick={ handleProductClick }
          { ...productShowcase }
        />
      </Box>
    </Box>
  );
});

export { LandingPage };
export default LandingPage;
