import { useState } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ProductShowcase } from '../../components/templates/ProductShowcase';
import { products } from '../../data/products';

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

좌측에 vertical tab 필터, 중앙에 \`ProductGrid\`를 배치한 제품 카탈로그 템플릿입니다.
레이아웃은 \`StickyAsideCenterLayout\`을 사용해 좌측 필터가 sticky로 고정되고,
그리드는 페이지 기준 시각적 정중앙에 배치됩니다.

### 동작 방식

1. \`products\` 배열에서 고유한 \`type\` 값을 자동으로 추출해 탭을 구성합니다.
2. \`All\` + 각 타입 탭이 vertical 방향으로 나열됩니다.
3. 선택된 타입에 따라 products를 필터링해 \`ProductGrid\`에 전달합니다.
4. \`timeValue\`는 그리드 전체에 동일하게 전달되어 낮/밤 블렌드가 동시에 흐릅니다.

### 반응형

- **md 이상**: 좌측 aside + 중앙 그리드 + 우측 빈 대칭 영역
- **md 미만**: aside가 상단, 그리드가 하단으로 스택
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
    timeValue: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '0(낮)~1(밤) 전역 시간 값',
      table: { type: { summary: 'number' }, defaultValue: { summary: '0' } },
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
    centerSize: {
      control: { type: 'number', min: 4, max: 12 },
      description: '중앙 콘텐츠 그리드 크기 (1-12)',
      table: { type: { summary: 'number' }, defaultValue: { summary: '9' } },
    },
    stickyTop: {
      control: { type: 'number', min: 0, max: 200 },
      description: '좌측 aside sticky 위치 (px)',
      table: { type: { summary: 'number' }, defaultValue: { summary: '88' } },
    },
    title: {
      control: 'text',
      description: '쇼케이스 상단 제목',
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

/** 전체 제품 카탈로그, All 탭 기본 선택 */
export const Default = {
  args: {
    products,
    timeValue: 0,
    initialType: 'all',
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <ProductShowcase { ...args } />
    </Box>
  ),
};

/** 초기 선택을 Stand로 지정 */
export const PreselectedType = {
  args: {
    products,
    timeValue: 0.2,
    initialType: 'stand',
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <ProductShowcase { ...args } />
    </Box>
  ),
};

/** 상단 제목과 전역 타임라인 슬라이더 결합 */
export const WithTitleAndTimeline = {
  render: () => {
    const [time, setTime] = useState(0.3);
    return (
      <Box sx={ { p: 4 } }>
        <Stack
          direction="row"
          alignItems="center"
          spacing={ 2 }
          sx={ { mb: 4, px: 1, maxWidth: 640 } }
        >
          <Typography
            variant="caption"
            sx={ { letterSpacing: '0.12em', textTransform: 'uppercase' } }
          >
            Day
          </Typography>
          <Slider
            value={ time }
            min={ 0 }
            max={ 1 }
            step={ 0.01 }
            onChange={ (_, v) => setTime(v) }
            sx={ { flex: 1 } }
          />
          <Typography
            variant="caption"
            sx={ { letterSpacing: '0.12em', textTransform: 'uppercase' } }
          >
            Night
          </Typography>
        </Stack>
        <ProductShowcase
          products={ products }
          timeValue={ time }
          title="Collection"
        />
      </Box>
    );
  },
};

/** 커스텀 라벨: 한글 타입명 노출 */
export const CustomLabels = {
  args: {
    products,
    timeValue: 0,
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
      <ProductShowcase { ...args } />
    </Box>
  ),
};

/** 좁은 중앙 (centerSize=6) — 필터에 더 많은 공간 할애 */
export const NarrowCenter = {
  args: {
    products,
    timeValue: 0,
    centerSize: 6,
    gridColumns: { xs: 2, sm: 2, md: 3, lg: 3, xl: 3 },
  },
  render: (args) => (
    <Box sx={ { p: 4 } }>
      <ProductShowcase { ...args } />
    </Box>
  ),
};
