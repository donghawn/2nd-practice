import { useRef, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { useMotionValueEvent, useMotionValue } from 'framer-motion';

/**
 * VideoScrubbing Component
 * 스크롤 위치에 따라 비디오를 프레임 단위로 재생(스크러빙)하는 컴포넌트입니다.
 *
 * 두 가지 동작 모드:
 * - **자체 스크롤 측정 (기본)**: `containerRef` 또는 자기 자신의 viewport 위치를
 *   기반으로 `window.scrollY` 를 읽어 progress 를 계산.
 * - **외부 progress 주입**: `progressValue` (framer-motion MotionValue) 가 전달되면
 *   IntersectionObserver/scroll listener 를 모두 끄고 그 motion value 변화에만
 *   반응해 currentTime 을 imperative 로 갱신. 가로 스크롤 컨테이너 안에 들어갈
 *   때처럼 부모가 progress 를 직접 도출해야 하는 경우에 사용.
 *
 * @param {string} src - 비디오 소스 경로 [Required]
 * @param {React.RefObject} containerRef - 스크롤 추적용 컨테이너 요소 [Optional]
 * @param {MotionValue<number>} progressValue - 외부에서 주입하는 0-1 진행도. 주어지면 자체 스크롤 측정을 끄고 이 값만 따른다 [Optional]
 * @param {Object} sx - MUI sx 스타일 [Optional]
 * @param {Object} scrollRange - 스크롤 범위 매핑 { start: 0, end: 1 } [Optional]
 * @param {function} onProgressChange - 진행도 변경 콜백 (progress: 0-1) [Optional]
 */
const VideoScrubbing = ({
  src,
  containerRef = null,
  progressValue = null,
  sx = {},
  scrollRange = { start: 0, end: 1 },
  onProgressChange,
  ...props
}) => {
  const videoRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  /**
   * progressValue 가 없을 때 useMotionValueEvent 가 항상 호출돼야 하는 hook 규칙을
   * 만족시키기 위한 더미 MotionValue. 영원히 'change' 가 발생하지 않으므로
   * 콜백도 호출되지 않는다.
   */
  const dummyProgress = useMotionValue(0);

  // Initialize video to frame 0 on load
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => {
      video.currentTime = 0;
    };

    video.addEventListener('loadeddata', handleLoadedData);

    if (video.readyState >= 2) {
      video.currentTime = 0;
    }

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
    };
  }, []);

  /**
   * 외부 MotionValue 주입 모드 — useMotionValueEvent 로 currentTime 만 imperative 갱신.
   * 자체 스크롤 측정 effect 두 개는 아래에서 progressValue 가 있으면 early-return 으로 끈다.
   */
  useMotionValueEvent(progressValue ?? dummyProgress, 'change', (v) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const clamped = Math.max(0, Math.min(1, v));
    const target = video.duration * clamped;
    if (Math.abs(video.currentTime - target) > 0.033) {
      video.currentTime = target;
    }
    onProgressChange?.(clamped);
  });

  useEffect(() => {
    if (progressValue) return; // 외부 progress 모드면 자체 IO 불필요
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [progressValue]);

  useEffect(() => {
    if (progressValue) return; // 외부 progress 모드면 scroll listener 불필요
    const video = videoRef.current;
    if (!video || !isInView) return;

    let animationFrameId = null;
    let lastScrollTime = 0;
    const throttleDelay = 16; // ~60fps

    const updateVideoTime = () => {
      const now = Date.now();
      if (now - lastScrollTime < throttleDelay) {
        animationFrameId = requestAnimationFrame(updateVideoTime);
        return;
      }
      lastScrollTime = now;

      let progress = 0;

      if (containerRef && containerRef.current) {
        const container = containerRef.current;
        const containerHeight = container.offsetHeight;
        const containerOffsetTop = container.offsetTop;
        const scrollY = window.scrollY || window.pageYOffset;

        progress = (scrollY - containerOffsetTop) / containerHeight;
      } else {
        const videoHeight = video.offsetHeight;
        const videoOffsetTop = video.offsetTop;
        const scrollY = window.scrollY || window.pageYOffset;

        progress = (scrollY - videoOffsetTop) / videoHeight;
      }

      // Apply scroll range mapping
      const { start, end } = scrollRange;
      progress = (progress - start) / (end - start);

      // Clamp between 0 and 1
      progress = Math.max(0, Math.min(1, progress));

      // Callback
      if (onProgressChange) {
        onProgressChange(progress);
      }

      // Update video time
      if (video.duration) {
        const targetTime = video.duration * progress;
        if (Math.abs(video.currentTime - targetTime) > 0.033) {
          video.currentTime = targetTime;
        }
      }

      animationFrameId = requestAnimationFrame(updateVideoTime);
    };

    animationFrameId = requestAnimationFrame(updateVideoTime);

    const handleScroll = () => {
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateVideoTime);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isInView, containerRef, scrollRange, onProgressChange, progressValue]);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
      }}
    >
      {/* Video */}
      <Box
        component="video"
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        sx={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 0,
          ...sx,
        }}
        {...props}
      >
        <source src={src} type="video/mp4" />
      </Box>
    </Box>
  );
};

export default VideoScrubbing;
