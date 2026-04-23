import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import { motion } from 'framer-motion';
import { useTimeline } from '../../app/TimelineProvider';
import { getTimelineBlend } from '../../styles/themes/createTimelineTheme';

/** framer-motion 을 MUI Box 에 바인딩 — sx/forwardRef 유지하면서 layout 기능 확보 */
const MotionBox = motion.create(Box);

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
 * 6. `layoutId` 를 주면 framer-motion 의 layout 추적이 활성화되어, 같은
 *    `layoutId` 를 가진 요소가 다른 라우트에서 마운트될 때 **위치·크기가
 *    자동 보간**된다 (공간 전이). UX 문서의 "공간 전이(Continuity × Immanence)"
 *    구체 구현.
 *
 * Props:
 * @param {string} dayImage - 낮 장면 이미지 src [Required]
 * @param {string} nightImage - 밤 장면 이미지 src [Required]
 * @param {string} alt - 밤 이미지에 부여할 대체 텍스트. 낮은 `aria-hidden` 처리됨 [Optional, 기본값: '']
 * @param {number} timeValue - 0(낮)~1(밤) 직접 지정 시 전역 구독을 override [Optional]
 * @param {string} sharedId - Shared Element 전환 키 (data-shared-id 속성으로만 부여) [Optional]
 * @param {string} layoutId - framer-motion layoutId. 지정 시 같은 id 를 가진 다른 요소와 layout 전이됨 [Optional]
 * @param {boolean} naturalSize - true 이면 day 이미지가 자연 높이(width 100% × 원본 비율)로 컨테이너 높이를 결정. night 이미지는 그 위에 absolute 오버레이되며 crop/letterbox 없이 비율 유지. false(기본) 이면 상위가 준 width/height 100% 를 채우는 cover 모드 [Optional, 기본값: false]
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
  layoutId,
  naturalSize = false,
  sx,
  imgSx,
  ...rest
}, ref) {
  const { hour } = useTimeline();
  /** 명시적 timeValue 가 있으면 clamp 후 사용, 없으면 전역 hour 에서 파생 */
  const blend = timeValue != null
    ? Math.min(1, Math.max(0, timeValue))
    : getTimelineBlend(hour);

  /**
   * naturalSize 모드: day 는 normal flow 로 컨테이너 높이를 결정,
   * night 는 그 위에 absolute 로 동일 영역을 채우되 비율 유지를 위해 contain.
   * 기본(fill) 모드: 둘 다 absolute + cover 로 상위 셀을 채움.
   */
  const dayImgSx = naturalSize
    ? { display: 'block', width: '100%', height: 'auto', ...imgSx }
    : { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...imgSx };

  const nightImgSx = naturalSize
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', ...imgSx }
    : { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...imgSx };

  const containerSx = {
    position: 'relative',
    width: '100%',
    height: naturalSize ? 'auto' : '100%',
    overflow: 'hidden',
    backgroundColor: 'grey.100',
    ...sx,
  };

  const children = (
    <>
      { dayImage && (
        <Box
          component="img"
          src={ dayImage }
          alt=""
          aria-hidden
          sx={ dayImgSx }
        />
      ) }
      { nightImage && (
        <Box
          component="img"
          src={ nightImage }
          alt={ alt }
          sx={ {
            ...nightImgSx,
            opacity: blend,
            transition: 'opacity 900ms cubic-bezier(0.32, 0.72, 0, 1)',
          } }
        />
      ) }
    </>
  );

  if (layoutId) {
    return (
      <MotionBox
        ref={ ref }
        data-shared-id={ sharedId }
        layoutId={ layoutId }
        transition={ { type: 'spring', stiffness: 260, damping: 34, mass: 0.9 } }
        sx={ containerSx }
        { ...rest }
      >
        { children }
      </MotionBox>
    );
  }

  return (
    <Box
      ref={ ref }
      data-shared-id={ sharedId }
      sx={ containerSx }
      { ...rest }
    >
      { children }
    </Box>
  );
});

export { TimeBlendImage };
export default TimeBlendImage;
