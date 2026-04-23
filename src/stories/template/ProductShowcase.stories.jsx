import Box from '@mui/material/Box';
import { ProductShowcase } from '../../components/templates/ProductShowcase';
import { products } from '../../data/products';
import { useTimeline } from '../../app/TimelineProvider';
import { getTimelineBlend } from '../../styles/themes/createTimelineTheme';

/**
 * Timeline 구독 래퍼 — 전역 `hour` 을 `getTimelineBlend` 로 변환해 timeValue 로 주입.
 * ProductShowcase 자체는 timeValue prop 을 유지하므로, 이 래퍼가 컨텍스트와의
 * 브릿지 역할만 한다. 하단 FloatingTimelineControl 로 hour 이 바뀌면 이미지
 * 블렌드가 테마와 같은 곡선으로 함께 흐른다.
 */
function TimelineAwareShowcase(props) {
  const { hour } = useTimeline();
  const timeValue = getTimelineBlend(hour);
  return <ProductShowcase { ...props } timeValue={ timeValue } />;
}

export default {
  title: 'Template/ProductShowcase',
  component: ProductShowcase,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## ProductShowcase

타입 탭 필터와 \`ProductGrid\`를 화면 폭 전체에 채우는 카탈로그 템플릿입니다.
좌측 sticky aside + 우측 main 의 2-컬럼 풀 폭 그리드이며, 필터는 뷰포트 폭에 따라
자동으로 방향이 전환됩니다.

### 동작 방식

1. \`products\` 배열에서 고유한 \`type\` 값을 자동으로 추출해 탭을 구성합니다.
2. \`All\` + 각 타입 탭이 데스크탑에서는 vertical, 모바일에서는 horizontal로 나열됩니다.
3. 선택된 타입에 따라 products를 필터링해 \`ProductGrid\`에 전달합니다.
4. \`timeValue\`는 이 스토리들에서 **전역 \`useTimeline()\`** 을 구독해 \`getTimelineBlend(hour)\` 로 자동 도출됩니다. 하단 FloatingTimelineControl 로 hour 을 바꾸면 모든 스토리의 이미지 블렌드가 테마와 동시에 흐릅니다.
5. \`title\` / \`description\` 은 그리드 위쪽에 중앙 정렬로 배치됩니다.

### 반응형

- **md 이상**: 좌측 vertical tab(sticky, asideSize=2) + 우측 main(나머지 10/12)
- **md 미만**: 상단 horizontal scrollable tab + 하단 그리드 (스택)
        `,
      },
    },
  },
  argTypes: {
    products: {
      control: 'object',
      description: '제품 배열',
      table: { type: { summary: 'Product[]' } },
    },
    initialType: {
      control: 'text',
      description: '초기 선택 타입. "all" 또는 제품 type 값',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'all' } },
    },
    typeLabels: {
      control: 'object',
      description: '타입별 표시 라벨 매핑',
      table: { type: { summary: 'object' } },
    },
    allLabel: {
      control: 'text',
      description: '전체 탭 라벨',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'All' } },
    },
    gridColumns: {
      control: 'object',
      description: 'ProductGrid 브레이크포인트별 컬럼 수',
      table: { type: { summary: 'object' } },
    },
    gridSpacing: {
      control: { type: 'number', min: 0, max: 8 },
      description: 'ProductGrid 간격',
      table: { type: { summary: 'number' }, defaultValue: { summary: '3' } },
    },
    asideSize: {
      control: { type: 'number', min: 1, max: 6 },
      description: '좌측 aside 컬럼 크기 (1-6, md 이상에서 적용)',
      table: { type: { summary: 'number' }, defaultValue: { summary: '2' } },
    },
    columnSpacing: {
      control: { type: 'number', min: 0, max: 8 },
      description: 'aside ↔ main 그리드 spacing (MUI Grid 단위)',
      table: { type: { summary: 'number' }, defaultValue: { summary: '2' } },
    },
    stickyTop: {
      control: { type: 'number', min: 0, max: 200 },
      description: '좌측 aside sticky 위치 (px)',
      table: { type: { summary: 'number' }, defaultValue: { summary: '88' } },
    },
    title: {
      control: 'text',
      description: '쇼케이스 상단 제목 (그리드 위쪽 중앙 정렬)',
      table: { type: { summary: 'string' } },
    },
    description: {
      control: 'text',
      description: '제목 아래 한 줄 설명 (중앙 정렬)',
      table: { type: { summary: 'string' } },
    },
    onProductClick: {
      action: 'product clicked',
      description: '제품 클릭 핸들러',
      table: { type: { summary: 'function' } },
    },
    onTypeChange: {
      action: 'type changed',
      description: '타입 변경 핸들러',
      table: { type: { summary: 'function' } },
    },
  },
};

/** 전체 제품 카탈로그, All 탭 기본 선택 — timeValue 는 전역 hour 에서 파생 */
export const Default = {
  args: {
    products,
    initialType: 'all',
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <TimelineAwareShowcase { ...args } />
    </Box>
  ),
};

/** 초기 선택을 Stand 로 지정 */
export const PreselectedType = {
  args: {
    products,
    initialType: 'stand',
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <TimelineAwareShowcase { ...args } />
    </Box>
  ),
};

/**
 * 상단 제목이 붙은 버전 — hour 조작은 하단 FloatingTimelineControl 로 통일.
 * (export 이름은 기존 URL 호환을 위해 `WithTitleAndTimeline` 유지 — 과거
 *  슬라이더 내장 구조의 잔재. 지금은 전역 컨트롤 하나에서 타임라인을 구독한다.)
 */
export const WithTitleAndTimeline = {
  render: () => (
    <Box sx={ { p: 4 } }>
      <TimelineAwareShowcase products={ products } title="Collection" />
    </Box>
  ),
};

/** 커스텀 라벨: 한글 타입명 노출 */
export const CustomLabels = {
  args: {
    products,
    allLabel: '전체',
    typeLabels: {
      ceiling: '실링',
      stand: '스탠드',
      wall: '월',
      desk: '데스크',
    },
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <TimelineAwareShowcase { ...args } />
    </Box>
  ),
};

/** 넓은 aside (asideSize=4) — 필터에 더 많은 공간 할애 */
export const WideAside = {
  args: {
    products,
    asideSize: 4,
    gridColumns: { xs: 2, sm: 2, md: 3, lg: 3, xl: 3 },
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <TimelineAwareShowcase { ...args } />
    </Box>
  ),
};
