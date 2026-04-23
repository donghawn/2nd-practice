import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { CircleDot, Repeat, Activity } from 'lucide-react';
import LineGrid from '../layout/LineGrid';
import { BrandValueCard } from '../card/BrandValueCard';
import { content } from '../../data/content';

/**
 * `content.brandValue.features` 의 icon 문자열 → lucide-react ReactNode 기본 매핑.
 * 외부에서 `iconMap` prop 으로 덮어쓸 수 있다.
 */
const DEFAULT_ICON_MAP = {
  CircleDot: <CircleDot strokeWidth={ 1 } />,
  Repeat: <Repeat strokeWidth={ 1 } />,
  Activity: <Activity strokeWidth={ 1 } />,
};

/**
 * BrandValueSection 컴포넌트
 *
 * 브랜드 가치(value) 항목 N개를 가로로 나열하는 섹션. `LineGrid container` 로
 * 12-컬럼을 features.length 만큼 균등 분할하고, 각 셀에 `BrandValueCard` 를
 * 배치한다. 카드는 ghost variant 로 두어 카드 자체 border 가 사라지고 LineGrid
 * 가 그어주는 1px 셀 사이 라인만 시각적 구분선이 된다 — HeroSection 의 라인
 * 그래픽 톤과 일관된다.
 *
 * 동작 흐름:
 * 1. `features` 의 각 항목을 `BrandValueCard` 에 매핑 (icon 문자열은 `iconMap` 으로 ReactNode 해석)
 * 2. `LineGrid container` 가 셀 사이 vertical line 자동 삽입 (모바일에서는 horizontal line)
 * 3. MUI Grid 의 기본 stretch 동작으로 한 행 카드가 가장 긴 카드 기준 높이에 맞춰진다
 * 4. 모바일(md 미만)은 LineGrid 가 컬럼을 size.xs(=12)로 인식해 자동 세로 스택
 *
 * Props:
 * @param {Array} features - 표시할 brand value 항목 배열. 각 아이템은 { id, icon, title, description, detailedDescription } [Optional, 기본값: content.brandValue.features]
 * @param {object} iconMap - icon 문자열 → ReactNode 매핑. DEFAULT_ICON_MAP 과 머지된다 [Optional]
 * @param {string} title - 섹션 상단 제목. 생략 시 미렌더 [Optional]
 * @param {string} cardVariant - 내부 카드 variant ('outlined' | 'elevation' | 'ghost' | 'filled') [Optional, 기본값: 'ghost']
 * @param {string} cardPadding - 내부 카드 padding ('none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl') [Optional, 기본값: 'lg']
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <BrandValueSection title="Brand Values" />
 * <BrandValueSection
 *   features={ customFeatures }
 *   iconMap={ { Star: <StarIcon strokeWidth={ 1 } /> } }
 * />
 */
const BrandValueSection = forwardRef(function BrandValueSection({
  features = content.brandValue.features,
  iconMap,
  title,
  cardVariant = 'ghost',
  cardPadding = 'lg',
  sx,
}, ref) {
  const mergedIconMap = { ...DEFAULT_ICON_MAP, ...iconMap };
  const count = features.length || 1;
  const colSize = Math.max(1, Math.floor(12 / count));

  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      { title && (
        <Typography
          variant="overline"
          sx={ {
            display: 'block',
            px: { xs: 3, sm: 4, md: 6, lg: 8 },
            py: 2,
            color: 'text.secondary',
            letterSpacing: '0.12em',
          } }
        >
          { title }
        </Typography>
      ) }
      <LineGrid container gap={ 0 }>
        { features.map((f) => (
          <Grid key={ f.id } size={ { xs: 12, md: colSize } } sx={ { display: 'flex' } }>
            <BrandValueCard
              icon={ mergedIconMap[f.icon] }
              title={ f.title }
              description={ f.description }
              detailedDescription={ f.detailedDescription }
              variant={ cardVariant }
              padding={ cardPadding }
              sx={ { borderRadius: 0, flex: 1 } }
            />
          </Grid>
        )) }
      </LineGrid>
    </Box>
  );
});

export { BrandValueSection };
export default BrandValueSection;
