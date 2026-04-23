import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import { useTimeline } from '../../app/TimelineProvider';
import { getTimelineBlend } from '../../styles/themes/createTimelineTheme';

/**
 * TimeBlendImage 컴포넌트
 *
 * 같은 장면의 **낮(day) / 밤(night) 두 이미지 쌍** 을 하나의 슬롯에 겹쳐 렌더하고,
 * 전역 타임라인(`useTimeline().hour`)에 따라 밤 이미지의 opacity 를 자동 보간한다.
 * 사이트 전체가 같은 `hour` 을 구독하므로 모든 TimeBlendImage 가 **같은 시각을 공유**한다.
 *
 * 동작 방식:
 * 1. 기본은 auto-subscribe — `useTimeline()` 에서 `hour` 을 읽고 `getTimelineBlend(hour)`
 *    로 0~1 블렌드 값을 도출한다.
 * 2. `timeValue` prop 을 명시적으로 주면 그 값이 우선 (ProductCard 등 기존 prop drilling
 *    호환).
 * 3. 낮 이미지는 항상 풀 opacity, 밤 이미지는 `opacity: blend`.
 * 4. 컨테이너는 `position: relative; width: 100%; height: 100%` 라 상위 셀의 크기를
 *    채운다. 고정 비율이 필요하면 상위에서 `aspectRatio` 를 적용.
 * 5. `sharedId` 를 주면 컨테이너에 `data-shared-id` 가 부여돼 상위 Shared Element
 *    Overlay 가 전환 대상으로 삼을 수 있다.
 *
 * Props:
 * @param {string} dayImage - 낮 장면 이미지 src [Required]
 * @param {string} nightImage - 밤 장면 이미지 src [Required]
 * @param {string} alt - 밤 이미지에 부여할 대체 텍스트. 낮은 `aria-hidden` 처리됨 [Optional, 기본값: '']
 * @param {number} timeValue - 0(낮)~1(밤) 직접 지정 시 전역 구독을 override [Optional]
 * @param {string} sharedId - Shared Element 전환 키 [Optional]
 * @param {object} sx - 외곽 컨테이너 추가 스타일 [Optional]
 * @param {object} imgSx - 내부 이미지(img) 공통 추가 스타일 [Optional]
 *
 * Example usage:
 * <TimeBlendImage
 *   dayImage={ arcLampLiving }
 *   nightImage={ arcLampLivingNight }
 *   alt="Arc lamp in living space"
 * />
 */
const TimeBlendImage = forwardRef(function TimeBlendImage({
  dayImage,
  nightImage,
  alt = '',
  timeValue,
  sharedId,
  sx,
  imgSx,
  ...rest
}, ref) {
  const { hour } = useTimeline();
  /** 명시적 timeValue 가 있으면 clamp 후 사용, 없으면 전역 hour 에서 파생 */
  const blend = timeValue != null
    ? Math.min(1, Math.max(0, timeValue))
    : getTimelineBlend(hour);

  const imgBase = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    ...imgSx,
  };

  return (
    <Box
      ref={ ref }
      data-shared-id={ sharedId }
      sx={ {
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: 'grey.100',
        ...sx,
      } }
      { ...rest }
    >
      { dayImage && (
        <Box
          component="img"
          src={ dayImage }
          alt=""
          aria-hidden
          sx={ imgBase }
        />
      ) }
      { nightImage && (
        <Box
          component="img"
          src={ nightImage }
          alt={ alt }
          sx={ {
            ...imgBase,
            opacity: blend,
            transition: 'opacity 900ms cubic-bezier(0.32, 0.72, 0, 1)',
          } }
        />
      ) }
    </Box>
  );
});

export { TimeBlendImage };
export default TimeBlendImage;
