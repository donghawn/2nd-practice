import { useState } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ProductGrid } from '../../components/templates/ProductGrid';
import { products } from '../../data/products';

export default {
  title: 'Template/ProductGrid',
  component: ProductGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
## ProductGrid

모든 제품을 반응형 그리드로 나열하는 쇼케이스 컨테이너입니다.
ProductCard를 내부에서 사용하며, 상위가 내려준 \`timeValue\`를 그리드 전체가 공유해
낮/밤 블렌드가 **동시에** 전이됩니다 (Lumenstate Continuity).

### 기본 반응형 브레이크포인트

| Breakpoint | Columns | 12분할 size |
|-----------|---------|-------------|
| xs (< 600px) | 2 | 6 |
| sm (600~900) | 3 | 4 |
| md (900~1200) | 4 | 3 |
| lg (1200~1536) | **5** | 2.4 |
| xl (> 1536px) | 5 | 2.4 |

\`columns\` prop으로 덮어쓸 수 있습니다.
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
    columns: {
      control: 'object',
      description: '브레이크포인트별 컬럼 수',
      table: {
        type: { summary: 'object' },
        defaultValue: { summary: '{ xs: 2, sm: 3, md: 4, lg: 5, xl: 5 }' },
      },
    },
    spacing: {
      control: { type: 'number', min: 0, max: 8 },
      description: 'Grid spacing',
      table: { type: { summary: 'number' }, defaultValue: { summary: '3' } },
    },
    onProductClick: {
      action: 'product clicked',
      description: '제품 클릭 핸들러',
      table: { type: { summary: 'function' } },
    },
  },
};

/** 전체 제품 카탈로그 (기본 반응형: PC 5 컬럼) */
export const Default = {
  args: {
    products,
    timeValue: 0,
    spacing: 3,
  },
};

/** 전역 타임라인 구독 — 슬라이더 하나가 그리드 전체의 시간을 바꾼다 */
export const GlobalTimeline = {
  render: () => {
    const [time, setTime] = useState(0);
    return (
      <Box>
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
        <ProductGrid products={ products } timeValue={ time } />
      </Box>
    );
  },
};

/** 좁은 그리드 (PC 4 컬럼) */
export const FourColumns = {
  args: {
    products,
    columns: { xs: 2, sm: 2, md: 3, lg: 4, xl: 4 },
    timeValue: 0.3,
  },
};

/** 넓은 그리드 (PC 6 컬럼) */
export const SixColumns = {
  args: {
    products,
    columns: { xs: 2, sm: 3, md: 4, lg: 6, xl: 6 },
    timeValue: 0.6,
  },
};
