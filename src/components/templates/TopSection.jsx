import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import LineGrid from '../layout/LineGrid';
import HeroSection from './HeroSection';
import BrandValueSection from './BrandValueSection';

/**
 * TopSection 컴포넌트
 *
 * 랜딩 최상단 영역. `HeroSection` 무드보드와 `BrandValueSection` 가치 카드 그리드를
 * 세로로 결합한 합성 템플릿이다. 두 섹션 사이는 `LineGrid` stack 모드의 Divider 가
 * 자동으로 1px 구분선을 그어준다 — HeroSection 내부의 LineGrid 라인 톤과 그대로
 * 이어져 페이지 전체가 단일 line system 으로 묶인다.
 *
 * 동작 흐름:
 * 1. 외곽 `LineGrid`(stack mode, gap=0) 가 자식 사이마다 Divider 삽입
 * 2. 첫 번째 자식 `HeroSection` 이 80vh 무드보드 + 좌측 브랜드 타이틀 오버레이를 렌더
 * 3. 두 번째 자식 `BrandValueSection` 이 LineGrid container 로 가치 카드 N개를 가로 분할
 * 4. 모바일에서는 두 섹션 모두 자동으로 세로 스택, LineGrid 라인은 그대로 유지
 *
 * Props:
 * @param {object} hero - HeroSection 에 그대로 전달될 props 객체 (primaryImage, primaryNightImage, secondaryImage, secondaryNightImage, title, tagline, height 등) [Required]
 * @param {object} brandValue - BrandValueSection 에 그대로 전달될 props 객체 (features, iconMap, title, cardVariant, cardPadding 등) [Optional]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <TopSection
 *   hero={ {
 *     primaryImage: arcLampLiving,
 *     primaryNightImage: arcLampLivingNight,
 *     secondaryImage: archLightGallery,
 *     secondaryNightImage: archLightGalleryNight,
 *     title: 'Lumenstate',
 *     tagline: 'Light defines the space.',
 *   } }
 *   brandValue={ { title: 'Brand Values' } }
 * />
 */
const TopSection = forwardRef(function TopSection({
  hero,
  brandValue,
  sx,
}, ref) {
  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      <LineGrid gap={ 0 }>
        <HeroSection { ...hero } />
        <BrandValueSection { ...brandValue } />
      </LineGrid>
    </Box>
  );
});

export { TopSection };
export default TopSection;
