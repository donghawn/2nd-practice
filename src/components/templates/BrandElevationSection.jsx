import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useMotionValue, useTransform } from 'framer-motion';
import { HorizontalScrollContainer } from '../content-transition/HorizontalScrollContainer';
import VideoScrubbing from '../scroll/VideoScrubbing';
import { content } from '../../data/content';

/**
 * 단일 elevation 슬라이드. 부모가 가진 0-1 scrollProgress MotionValue 에서
 * 자기 구간 [i/N, (i+1)/N] 을 0-1 로 정규화한 로컬 progress MotionValue 를 만들어
 * VideoScrubbing 에 전달한다.
 *
 * 컴포넌트로 분리한 이유: useTransform 은 hook 이라 map 콜백 안에서 호출 불가.
 * 슬라이드별로 별도의 컴포넌트 인스턴스 안에서 호출돼야 hook 순서 규칙을 만족.
 */
function ElevationSlide({ slide, index, count, scrollProgress }) {
  const localProgress = useTransform(scrollProgress, (p) => {
    const v = p * count - index;
    return v < 0 ? 0 : v > 1 ? 1 : v;
  });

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
        <VideoScrubbing
          src={ slide.video }
          progressValue={ localProgress }
          sx={ {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          } }
        />
        { (slide.label || slide.caption) && (
          <Box
            sx={ {
              position: 'absolute',
              left: { xs: 3, md: 6 },
              bottom: { xs: 3, md: 6 },
              color: 'common.white',
              mixBlendMode: 'difference',
              pointerEvents: 'none',
            } }
          >
            { slide.label && (
              <Typography
                variant="overline"
                sx={ { display: 'block', letterSpacing: '0.16em', mb: 0.5 } }
              >
                { slide.label }
              </Typography>
            ) }
            { slide.caption && (
              <Typography variant="body2" sx={ { opacity: 0.9 } }>
                { slide.caption }
              </Typography>
            ) }
          </Box>
        ) }
      </Box>
    </HorizontalScrollContainer.Slide>
  );
}

/**
 * BrandElevationSection 컴포넌트
 *
 * 브랜드 elevation 시리즈 비디오들을 가로 스크롤 + 프레임 스크러빙으로 보여주는 섹션.
 * `HorizontalScrollContainer` (세로→가로 변환) 와 `VideoScrubbing` (스크롤→비디오
 * currentTime) 을 결합하되, 각 슬라이드의 비디오가 화면에 들어오는 구간에서만 자기
 * 비디오를 스크럽 하도록 컨테이너 진행도를 N 등분해 로컬 progress 로 매핑한다.
 *
 * 동작 흐름:
 * 1. `useMotionValue(0)` 로 공유 progress 채널 생성 — React state 가 아니므로 진행 중 리렌더 0회
 * 2. HorizontalScrollContainer.onScrollProgress 콜백이 progress.set(v) 로 motion value 만 갱신
 * 3. 슬라이드 i 는 `useTransform(progress, p => clamp(p*N - i, 0, 1))` 로 자기 구간 0-1 도출
 * 4. VideoScrubbing 의 `progressValue` prop 으로 motion value 를 직접 주입 → 내부 IO/scroll 우회, useMotionValueEvent 로 currentTime 만 imperative 갱신
 *
 * Props:
 * @param {Array} slides - 슬라이드 배열. 각 항목 { id, video, label?, caption? } [Optional, 기본값: content.brandElevation.slides]
 * @param {string} title - 섹션 상단 제목 (가로 스크롤 시작 전 위쪽 영역에 중앙 정렬) [Optional, 기본값: content.brandElevation.sectionTitle]
 * @param {string} description - 제목 아래 한 줄 설명 [Optional, 기본값: content.brandElevation.sectionSubtitle]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <BrandElevationSection />
 * <BrandElevationSection slides={ customSlides } title="Series" />
 */
const BrandElevationSection = forwardRef(function BrandElevationSection({
  slides = content.brandElevation.slides,
  title = content.brandElevation.sectionTitle,
  description = content.brandElevation.sectionSubtitle,
  sx,
}, ref) {
  const scrollProgress = useMotionValue(0);
  const count = slides.length;

  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      { (title || description) && (
        <Box
          sx={ {
            textAlign: 'center',
            px: { xs: 3, sm: 4, md: 6, lg: 8 },
            py: { xs: 6, md: 10 },
          } }
        >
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
      <HorizontalScrollContainer
        gap="0px"
        padding="0px"
        onScrollProgress={ (v) => scrollProgress.set(v) }
      >
        { slides.map((slide, i) => (
          <ElevationSlide
            key={ slide.id }
            slide={ slide }
            index={ i }
            count={ count }
            scrollProgress={ scrollProgress }
          />
        )) }
      </HorizontalScrollContainer>
    </Box>
  );
});

export { BrandElevationSection };
export default BrandElevationSection;
