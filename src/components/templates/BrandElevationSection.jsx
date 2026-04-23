import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import { HorizontalScrollContainer } from '../content-transition/HorizontalScrollContainer';
import { content } from '../../data/content';

/** 단일 elevation 슬라이드. 100vw × 100vh 안에 비디오가 자동 재생되는 셀. */
function ElevationSlide({ slide }) {
  return (
    <HorizontalScrollContainer.Slide>
      <Box
        sx={ {
          width: '100vw',
          height: '100vh',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'background.default',
        } }
      >
        <Box
          component="video"
          src={ slide.video }
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          sx={ {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          } }
        />
      </Box>
    </HorizontalScrollContainer.Slide>
  );
}

/**
 * BrandElevationSection 컴포넌트
 *
 * 브랜드 elevation 시리즈 비디오들을 가로 스크롤 시퀀스로 보여주는 섹션.
 * `HorizontalScrollContainer` (세로→가로 변환) 안에 슬라이드마다 `<video>` 를
 * `autoPlay loop muted playsInline` 으로 자동 재생한다 — 스크롤 위치와 무관하게
 * 배경 무비처럼 계속 루프.
 *
 * Props:
 * @param {Array} slides - 슬라이드 배열. 각 항목 { id, video } [Optional, 기본값: content.brandElevation.slides]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <BrandElevationSection />
 * <BrandElevationSection slides={ customSlides } />
 */
const BrandElevationSection = forwardRef(function BrandElevationSection({
  slides = content.brandElevation.slides,
  sx,
}, ref) {
  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      <HorizontalScrollContainer gap="0px" padding="0px">
        { slides.map((slide) => (
          <ElevationSlide key={ slide.id } slide={ slide } />
        )) }
      </HorizontalScrollContainer>
    </Box>
  );
});

export { BrandElevationSection };
export default BrandElevationSection;
