import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { CustomCard } from './CustomCard';

/**
 * ProductCard 컴포넌트
 *
 * Lumenstate UX의 "공간의 한 단면"을 체화하는 제품 카드.
 * Day / Night 두 장의 이미지를 `timeValue`(0~1)로 블렌드하여,
 * 동일한 장면이 시간의 흐름 속에서 어떻게 변주되는지 단일 썸네일에 담는다.
 *
 * 동작 방식:
 * 1. `images[0]`를 낮 장면으로, `images[1]`을 밤 장면으로 겹쳐 렌더한다.
 * 2. `timeValue`(0~1)로 밤 이미지의 opacity를 조정해 장면을 블렌딩한다
 *    (0: 완전한 낮, 1: 완전한 밤). 전역 시간 상태를 구독하여 사용.
 * 3. 가격/별점/CTA 같은 UI 크롬은 의도적으로 제거한다 (Immanence).
 *    카드는 조용히 "장면"으로 존재하고, 메타는 제목과 캡션으로 최소화한다.
 * 4. `ref`를 forwarding하고 미디어에 `data-shared-id`를 부여해,
 *    상위 Shared Element Overlay가 전환 전/후 좌표를 측정할 수 있게 한다.
 * 5. hover 시 매우 옅은 이미지 스케일만 적용해 상호작용 여지만 남긴다.
 *
 * Props:
 * @param {string|number} id - 제품 식별자. sharedId 기본값 생성에 사용 [Required]
 * @param {string} title - 제품명 [Required]
 * @param {string[]} images - [dayImageSrc, nightImageSrc] 순서의 이미지 쌍 [Required]
 * @param {number} timeValue - 0(낮)~1(밤) 사이의 시간 값 [Optional, 기본값: 0]
 * @param {string} type - 제품 타입 (ceiling, stand, wall, desk). Chip으로 표시 [Optional]
 * @param {number} lux - 조도 값 (lx). 제목 하단에 표시 [Optional]
 * @param {number} kelvin - 색온도 값 (K). 제목 하단에 표시 [Optional]
 * @param {string} ratio - 미디어 영역의 aspect ratio [Optional, 기본값: '4/5']
 * @param {string} sharedId - Shared Element 전환 키. 미지정 시 `product-${id}` [Optional]
 * @param {function} onClick - 카드 클릭 핸들러. 제품 상세로의 전이 트리거 [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductCard
 *   id={product.id}
 *   title={product.title}
 *   images={product.images}
 *   type={product.type}
 *   lux={product.lux}
 *   kelvin={product.kelvin}
 *   timeValue={globalTime}
 *   onClick={() => navigate(`/product/${product.id}`)}
 * />
 */
const ProductCard = forwardRef(function ProductCard({
  id,
  title,
  images = [],
  timeValue = 0,
  type,
  lux,
  kelvin,
  ratio = '4/5',
  sharedId,
  onClick,
  sx,
  ...props
}, ref) {
  const [dayImage, nightImage] = images;
  /** 0~1 범위 클램프 */
  const blend = Math.min(Math.max(timeValue, 0), 1);
  const sharedKey = sharedId || (id != null ? `product-${id}` : undefined);

  /**
   * Day / Night 이미지를 겹쳐 렌더하는 미디어 슬롯.
   * 밤 이미지의 opacity 만으로 블렌드하여 낮에서 밤으로 자연스럽게 전이된다.
   */
  const mediaSlot = (
    <Box
      data-shared-id={sharedKey}
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: 'grey.100',
      }}
    >
      {dayImage && (
        <Box
          component="img"
          src={dayImage}
          alt=""
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}
      {nightImage && (
        <Box
          component="img"
          src={nightImage}
          alt={title}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: blend,
            transition: 'opacity 600ms ease-out',
          }}
        />
      )}
      {!dayImage && !nightImage && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'grey.200',
          }}
        />
      )}
    </Box>
  );

  return (
    <CustomCard
      ref={ref}
      layout="vertical"
      variant="ghost"
      mediaSlot={mediaSlot}
      mediaRatio={ratio}
      contentPadding="none"
      gap="sm"
      onClick={onClick}
      data-product-id={id}
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        borderRadius: 0,
        border: 'none',
        '& .custom-card-media img': {
          transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease-out',
        },
        '&:hover .custom-card-media img': {
          transform: 'scale(1.03)',
        },
        ...sx,
      }}
      {...props}
    >
      <Box sx={{ pt: 1.5 }}>
        {type && (
          <Chip
            label={type}
            size="small"
            sx={{
              mb: 1,
              height: 20,
              fontSize: '0.68rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              borderRadius: 0.5,
              backgroundColor: 'common.black',
              color: 'common.white',
            }}
          />
        )}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            letterSpacing: '0.01em',
            color: 'text.primary',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </Typography>
        {(lux != null || kelvin != null) && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              mt: 0.5,
              color: 'text.secondary',
              letterSpacing: '0.04em',
            }}
          >
            {lux != null && `${lux} LX`}
            {lux != null && kelvin != null && ' · '}
            {kelvin != null && `${kelvin} K`}
          </Typography>
        )}
      </Box>
    </CustomCard>
  );
});

export { ProductCard };
