import Box from '@mui/material/Box';
import { BrandValueSection } from '../../components/templates/BrandValueSection';
import { content } from '../../data/content';

export default {
  title: 'Template/BrandValueSection',
  component: BrandValueSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## BrandValueSection

\`content.brandValue.features\` 의 모든 가치 항목을 가로로 나열하는 섹션입니다.
\`LineGrid container\` 로 12-컬럼을 features 수만큼 균등 분할하고, 각 셀에
\`BrandValueCard\` 를 ghost variant 로 배치해 카드 자체 border 가 사라지고
LineGrid 의 1px 라인만 시각적 구분선으로 남도록 설계되었습니다 — HeroSection
과 톤을 통일합니다.

### 동작 방식

1. \`features\` 의 각 항목을 \`BrandValueCard\` 로 매핑합니다 (icon 문자열은 \`iconMap\` 으로 ReactNode 해석).
2. 셀 사이에는 LineGrid 가 vertical line 을 자동 삽입합니다.
3. \`equalHeight\` 로 카드 높이가 균등화되어 텍스트 길이가 달라도 정렬이 유지됩니다.
4. 모바일(md 미만)은 LineGrid 가 컬럼을 size.xs(=12)로 인식해 자동 세로 스택, 라인은 horizontal 로 전환됩니다.

### 데이터 흐름

기본값으로 \`content.brandValue.features\` 를 사용합니다. 외부에서 \`features\`/\`iconMap\`
prop 으로 덮어쓸 수 있습니다.
        `,
      },
    },
  },
  argTypes: {
    features: {
      control: 'object',
      description: 'BrandValueCard 로 렌더할 항목 배열',
      table: { type: { summary: 'BrandValueFeature[]' } },
    },
    iconMap: {
      control: 'object',
      description: 'icon 문자열 → ReactNode 매핑 (DEFAULT_ICON_MAP 과 머지)',
      table: { type: { summary: 'object' } },
    },
    title: {
      control: 'text',
      description: '섹션 상단 제목 (생략 시 미렌더)',
      table: { type: { summary: 'string' } },
    },
    cardVariant: {
      control: 'select',
      options: ['outlined', 'elevation', 'ghost', 'filled'],
      description: '내부 카드 variant',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'ghost' } },
    },
    cardPadding: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
      description: '내부 카드 padding',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'lg' } },
    },
  },
};

/** content.brandValue.features 기본 데이터로 렌더 */
export const Default = {
  args: {
    features: content.brandValue.features,
    title: 'Brand Values',
  },
  render: (args) => (
    <Box>
      <BrandValueSection { ...args } />
    </Box>
  ),
};

/** 제목 없이 카드만 — 다른 섹션과 결합할 때 사용하는 형태 */
export const WithoutTitle = {
  args: {
    features: content.brandValue.features,
  },
  render: (args) => (
    <Box>
      <BrandValueSection { ...args } />
    </Box>
  ),
};

/** outlined 카드 variant — LineGrid 라인과 카드 border 가 동시 존재 (대안 톤) */
export const OutlinedCards = {
  args: {
    features: content.brandValue.features,
    title: 'Brand Values (Outlined)',
    cardVariant: 'outlined',
  },
  render: (args) => (
    <Box>
      <BrandValueSection { ...args } />
    </Box>
  ),
};
