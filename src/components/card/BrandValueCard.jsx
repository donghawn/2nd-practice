import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CardContainer } from './CardContainer';

/**
 * BrandValueCard 컴포넌트
 *
 * 브랜드 가치(value) 한 건을 시각화하는 정보 카드.
 * 상단 아이콘 + 영문 타이틀/한 줄 요약 + 한글 상세 설명으로 구성된다.
 * `content.brandValue.features` 의 한 항목을 그대로 매핑할 수 있도록 설계됐다.
 *
 * 동작 흐름:
 * 1. 상단에 icon ReactNode 노출 (consumer 가 lucide-react 등에서 해석해 주입)
 * 2. 가운데 영역에 title (h6) + 한 줄 description
 * 3. 하단에 detailedDescription (한글, body2) — 카드가 stretch 될 때 mt:auto 로 바닥 정렬
 * 4. CardContainer 위임으로 variant/padding/isInteractive 등 모든 카드 옵션 사용 가능
 *
 * Props:
 * @param {node} icon - 상단 아이콘 ReactNode [Optional]
 * @param {string} title - 타이틀 [Required]
 * @param {string} description - 한 줄 짧은 설명 [Optional]
 * @param {string} detailedDescription - 상세 설명 [Optional]
 * @param {number} iconSize - 아이콘 크기(px) [Optional, 기본값: 28]
 * @param {string} variant - CardContainer variant ('outlined' | 'elevation' | 'ghost' | 'filled') [Optional, 기본값: 'outlined']
 * @param {string} padding - CardContainer padding ('none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl') [Optional, 기본값: 'lg']
 * @param {boolean} isInteractive - hover 인터랙션 활성화 [Optional, 기본값: false]
 * @param {function} onClick - 클릭 핸들러 [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * import { CircleDot } from 'lucide-react';
 * <BrandValueCard
 *   icon={ <CircleDot strokeWidth={ 1 } /> }
 *   title="Immanence"
 *   description="Light quietly residing within the space."
 *   detailedDescription="조명이 건축과 하나가 되어 은은하고 눈부심 없는 빛을 전합니다."
 * />
 */
const BrandValueCard = forwardRef(function BrandValueCard({
  icon,
  title,
  description,
  detailedDescription,
  iconSize = 28,
  variant = 'outlined',
  padding = 'lg',
  isInteractive = false,
  onClick,
  sx,
  ...props
}, ref) {
  return (
    <CardContainer
      ref={ ref }
      variant={ variant }
      padding={ padding }
      isInteractive={ isInteractive }
      onClick={ onClick }
      sx={ {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        ...sx,
      } }
      { ...props }
    >
      <Box
        sx={ {
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          height: '100%',
        } }
      >
        { icon && (
          <Box
            aria-hidden
            sx={ {
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              color: 'text.primary',
              '& > svg': {
                width: iconSize,
                height: iconSize,
              },
            } }
          >
            { icon }
          </Box>
        ) }

        <Box sx={ { display: 'flex', flexDirection: 'column', gap: 0.75 } }>
          <Typography
            variant="h6"
            sx={ { fontWeight: 600, letterSpacing: '-0.01em' } }
          >
            { title }
          </Typography>
          { description && (
            <Typography variant="body2" sx={ { color: 'text.secondary' } }>
              { description }
            </Typography>
          ) }
        </Box>

        { detailedDescription && (
          <Typography
            variant="body2"
            sx={ {
              color: 'text.secondary',
              lineHeight: 1.7,
              mt: 'auto',
            } }
          >
            { detailedDescription }
          </Typography>
        ) }
      </Box>
    </CardContainer>
  );
});

export { BrandValueCard };
export default BrandValueCard;
