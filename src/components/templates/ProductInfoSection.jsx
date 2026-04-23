import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/**
 * 스펙 테이블용 정의.
 * - products.js 의 원천 필드를 그대로 표시 가능한 형태로 매핑한다.
 * - 값이 없으면 해당 행은 렌더 스킵.
 */
const SPEC_DEFS = [
  { key: 'type', label: 'Type' },
  { key: 'mounting', label: 'Mounting' },
  { key: 'form', label: 'Form' },
  { key: 'lightPattern', label: 'Light pattern' },
  { key: 'lux', label: 'Illuminance', suffix: ' lx' },
  { key: 'kelvin', label: 'Color temperature', suffix: ' K' },
];

/** 섹션 내부 소제목 — overline 톤으로 차분하게 */
function SubHeading({ children }) {
  return (
    <Typography
      variant="overline"
      sx={ {
        display: 'block',
        mb: 2,
        color: 'text.secondary',
        letterSpacing: '0.14em',
        fontWeight: 600,
      } }
    >
      { children }
    </Typography>
  );
}

/**
 * ProductInfoSection 컴포넌트
 *
 * 제품 상세 하단의 정보 영역. 이전 버전의 탭 전환을 제거하고 **Description 과
 * Specifications 를 한 화면에 순차 표시** 한다 — 사용자가 클릭 없이 두 정보를
 * 모두 읽을 수 있도록, 브랜드의 "서사 읽기" 톤과 일치시킨다.
 *
 * 동작 방식:
 * 1. Description 블록: `product.description` 을 본문 톤으로 표시.
 * 2. Divider 한 줄로 두 블록을 시각적으로 분리.
 * 3. Specifications 블록: `SPEC_DEFS` 순으로 `product` 필드를 읽어 정의
 *    리스트로 렌더. 빈 값은 스킵.
 *
 * Props:
 * @param {object} product - 제품 객체 [Required]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductInfoSection product={ product } />
 */
export function ProductInfoSection({ product, sx }) {
  if (!product) return null;

  const specEntries = SPEC_DEFS
    .map((def) => {
      const raw = product[def.key];
      if (raw === undefined || raw === null || raw === '') return null;
      return { ...def, value: def.suffix ? `${raw}${def.suffix}` : String(raw) };
    })
    .filter(Boolean);

  return (
    <Box component="section" sx={ { width: '100%', ...sx } }>
      <Box>
        <SubHeading>Description</SubHeading>
        <Typography
          variant="body1"
          sx={ {
            color: 'text.primary',
            lineHeight: 1.9,
            letterSpacing: '0.01em',
            whiteSpace: 'pre-line',
          } }
        >
          { product.description }
        </Typography>
      </Box>

      { specEntries.length > 0 && (
        <>
          <Divider sx={ { my: { xs: 4, md: 6 } } } />
          <Box>
            <SubHeading>Specifications</SubHeading>
            <Stack
              divider={ <Box sx={ { borderBottom: '1px solid', borderColor: 'divider' } } /> }
            >
              { specEntries.map((def) => (
                <Box
                  key={ def.key }
                  sx={ {
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 3,
                    py: 1.5,
                  } }
                >
                  <Typography
                    variant="overline"
                    sx={ {
                      color: 'text.secondary',
                      letterSpacing: '0.12em',
                    } }
                  >
                    { def.label }
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={ {
                      color: 'text.primary',
                      fontWeight: 500,
                      textAlign: 'right',
                    } }
                  >
                    { def.value }
                  </Typography>
                </Box>
              )) }
            </Stack>
          </Box>
        </>
      ) }
    </Box>
  );
}

export default ProductInfoSection;
