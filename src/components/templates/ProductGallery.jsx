import { useState } from 'react';
import Box from '@mui/material/Box';
import { TimeBlendImage } from '../media/TimeBlendImage';

/**
 * ProductGallery 컴포넌트
 *
 * 제품 상세의 좌측 대형 히어로 이미지 영역. 각 제품은 `[dayImage, nightImage]`
 * 두 장의 같은 장면 쌍으로 구성되므로, 360도 회전 대신 **같은 장면의 시간 흐름**
 * 을 그대로 보여주는 것이 브랜드 톤(Continuity)에 맞다.
 *
 * 동작 방식:
 * 1. 주 뷰는 `TimeBlendImage` — `timeValue` 미지정 시 전역 타임라인 자동 구독.
 * 2. 하단 얇은 rail 에 day / night 썸네일을 노출. 클릭 시 로컬 override 로
 *    해당 쌍의 시각을 순간 고정(0 또는 1)한다. 페이지 이탈 시 휘발 — UX 문서
 *    데이터 모델의 "전역 시간 값은 휘발" 원칙과 충돌하지 않도록, 상위의 전역
 *    시간은 건드리지 않고 내부 로컬 override 로만 동작한다.
 * 3. `sharedId` 를 받아 주 이미지 컨테이너에 `data-shared-id` 를 부여해
 *    랜딩의 ProductCard 와 같은 키로 공간 전이 히트 포인트를 제공한다.
 *
 * Props:
 * @param {string[]} images - [dayImageSrc, nightImageSrc] 순서의 이미지 쌍 [Required]
 * @param {string} alt - 제품 대체 텍스트 [Optional]
 * @param {string} sharedId - Shared Element 전환 키 [Optional]
 * @param {string} ratio - 메인 이미지 aspect ratio [Optional, 기본값: '4/5']
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductGallery
 *   images={ product.images }
 *   alt={ product.title }
 *   sharedId={ `product-${product.id}` }
 * />
 */
export function ProductGallery({
  images = [],
  alt = '',
  sharedId,
  ratio = '4/5',
  sx,
}) {
  const [dayImage, nightImage] = images;
  /**
   * localTime:
   * - null: 전역 타임라인 구독 (기본)
   * - 0   : 주간 고정 (day 썸네일 클릭)
   * - 1   : 야간 고정 (night 썸네일 클릭)
   */
  const [localTime, setLocalTime] = useState(null);

  const thumbs = [
    { src: dayImage, timeValue: 0, label: 'day' },
    { src: nightImage, timeValue: 1, label: 'night' },
  ].filter((t) => Boolean(t.src));

  return (
    <Box sx={ { width: '100%', ...sx } }>
      <Box
        sx={ {
          width: '100%',
          aspectRatio: ratio,
          overflow: 'hidden',
          backgroundColor: 'grey.100',
        } }
      >
        <TimeBlendImage
          dayImage={ dayImage }
          nightImage={ nightImage }
          alt={ alt }
          timeValue={ localTime ?? undefined }
          sharedId={ sharedId }
          layoutId={ sharedId }
        />
      </Box>
      { thumbs.length > 1 && (
        <Box
          sx={ {
            mt: 1.5,
            display: 'flex',
            gap: 1,
          } }
        >
          { thumbs.map((t) => {
            const isActive = localTime === t.timeValue;
            return (
              <Box
                key={ t.label }
                role="button"
                tabIndex={ 0 }
                aria-label={ `View ${t.label} scene` }
                aria-pressed={ isActive }
                onClick={ () => setLocalTime(isActive ? null : t.timeValue) }
                onKeyDown={ (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLocalTime(isActive ? null : t.timeValue);
                  }
                } }
                sx={ {
                  flex: '0 0 72px',
                  aspectRatio: '1/1',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  outline: isActive ? '1px solid' : '1px solid transparent',
                  outlineColor: isActive ? 'text.primary' : 'transparent',
                  outlineOffset: 2,
                  transition: 'outline-color 200ms ease, opacity 200ms ease',
                  opacity: isActive ? 1 : 0.72,
                  '&:hover': { opacity: 1 },
                  '&:focus-visible': {
                    outline: '2px solid',
                    outlineColor: 'text.primary',
                    outlineOffset: 2,
                  },
                } }
              >
                <Box
                  component="img"
                  src={ t.src }
                  alt={ `${alt} - ${t.label}` }
                  sx={ {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  } }
                />
              </Box>
            );
          }) }
        </Box>
      ) }
    </Box>
  );
}

export default ProductGallery;
