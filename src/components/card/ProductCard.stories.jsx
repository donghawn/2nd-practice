import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ProductCard } from './ProductCard';
import { products } from '../../data/products';

/**
 * Storybook 데모용 낮/밤 이미지 쌍.
 * 실제 서비스에서는 `products[n].images` (Day/Night 페어)를 전달한다.
 */
const demoPairs = products.slice(0, 6).map((product) => ({
  id: product.id,
  title: product.title,
  type: product.type,
  lux: product.lux,
  kelvin: product.kelvin,
  images: product.images,
}));

export default {
  title: 'Component/3. Card/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## ProductCard

Lumenstate UX 가이드의 "공간의 한 단면"을 체화한 제품 카드입니다. 낮/밤 두 장의 이미지를
\`timeValue\`(0~1)로 블렌드하여 동일한 장면이 시간의 흐름 속에서 어떻게 변주되는지를 단일
썸네일에 담습니다.

### 설계 원칙

| 원칙 | 적용 |
|------|------|
| **Immanence** | 가격/별점/CTA 같은 크롬 제거. 제목과 옅은 캡션만 남김 |
| **Continuity** | 전역 타임라인을 구독해 낮→밤을 부드럽게 블렌드 |
| **Shared Element** | 미디어 요소에 \`data-shared-id\` 부여, ref forwarding으로 좌표 측정 지원 |

### 다른 카드와의 차이

| 요소 | ImageCard | ProductCard |
|------|-----------|-------------|
| **이미지** | 단일 소스 | Day/Night 페어 블렌드 |
| **시간 반응** | 없음 | \`timeValue\` 0~1 구독 |
| **UI 크롬** | 좋아요 버튼 오버레이 | 의도적으로 제거 (장면으로 존재) |
| **전환 연결** | — | Shared Element 전이 진입점 |
        `,
      },
    },
  },
  argTypes: {
    id: {
      control: 'text',
      description: '제품 식별자. sharedId 기본값 생성에 사용',
      table: { type: { summary: 'string | number' } },
    },
    title: {
      control: 'text',
      description: '제품명',
      table: { type: { summary: 'string' } },
    },
    images: {
      control: 'object',
      description: '[dayImageSrc, nightImageSrc] 순서의 이미지 쌍',
      table: { type: { summary: 'string[]' } },
    },
    timeValue: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '0(낮)~1(밤) 사이의 시간 값. 전역 타임라인에서 전달',
      table: { type: { summary: 'number' }, defaultValue: { summary: '0' } },
    },
    type: {
      control: 'select',
      options: ['ceiling', 'stand', 'wall', 'desk'],
      description: '제품 타입. 제목 위에 Chip으로 표시',
      table: { type: { summary: 'string' } },
    },
    lux: {
      control: { type: 'number', min: 0, max: 1000 },
      description: '조도 값 (lx). 제목 하단에 표시',
      table: { type: { summary: 'number' } },
    },
    kelvin: {
      control: { type: 'number', min: 2000, max: 6500 },
      description: '색온도 값 (K). 제목 하단에 표시',
      table: { type: { summary: 'number' } },
    },
    ratio: {
      control: 'select',
      options: ['1/1', '4/5', '3/4', '4/3', '16/9'],
      description: '미디어 영역의 aspect ratio',
      table: { type: { summary: 'string' }, defaultValue: { summary: '4/5' } },
    },
    sharedId: {
      control: 'text',
      description: 'Shared Element 전환 키 (미지정 시 `product-${id}`)',
      table: { type: { summary: 'string' } },
    },
    onClick: {
      action: 'clicked',
      description: '카드 클릭 핸들러 (제품 상세로의 전이 트리거)',
      table: { type: { summary: 'function' } },
    },
  },
};

/** 기본 ProductCard (timeValue 슬라이더로 블렌드 확인) */
export const Default = {
  args: {
    id: demoPairs[0].id,
    title: demoPairs[0].title,
    images: demoPairs[0].images,
    timeValue: 0,
    type: demoPairs[0].type,
    lux: demoPairs[0].lux,
    kelvin: demoPairs[0].kelvin,
    ratio: '4/5',
  },
  render: (args) => (
    <Box sx={ { width: 280 } }>
      <ProductCard { ...args } />
    </Box>
  ),
};

/** 낮 → 황혼 → 밤 블렌드 비교 */
export const TimeBlend = {
  render: () => {
    const frames = [
      { label: 'Day (0.0)', timeValue: 0 },
      { label: 'Dusk (0.5)', timeValue: 0.5 },
      { label: 'Night (1.0)', timeValue: 1 },
    ];
    const pair = demoPairs[1];
    return (
      <Stack direction="row" spacing={ 3 }>
        { frames.map((frame) => (
          <Box key={ frame.label } sx={ { width: 240 } }>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={ { mb: 1, display: 'block', letterSpacing: '0.08em' } }
            >
              { frame.label }
            </Typography>
            <ProductCard
              id={ pair.id }
              title={ pair.title }
              images={ pair.images }
              type={ pair.type }
              lux={ pair.lux }
              kelvin={ pair.kelvin }
              timeValue={ frame.timeValue }
            />
          </Box>
        )) }
      </Stack>
    );
  },
};

/** 전역 타임라인 조작 시뮬레이션 — 슬라이더 하나가 그리드 전체를 구독 */
export const GlobalTimeline = {
  render: () => {
    const [time, setTime] = useState(0);
    return (
      <Box sx={ { width: '100%', maxWidth: 1040 } }>
        <Stack
          direction="row"
          alignItems="center"
          spacing={ 2 }
          sx={ { mb: 4, px: 1 } }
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
        <Grid container spacing={ 3 }>
          { demoPairs.map((pair) => (
            <Grid key={ pair.id } size={ { xs: 6, sm: 4, md: 3 } }>
              <ProductCard
                id={ pair.id }
                title={ pair.title }
                images={ pair.images }
                type={ pair.type }
                lux={ pair.lux }
                kelvin={ pair.kelvin }
                timeValue={ time }
              />
            </Grid>
          )) }
        </Grid>
      </Box>
    );
  },
  parameters: { layout: 'padded' },
};

/** 제품 카탈로그 그리드 — 쇼케이스 레이아웃 */
export const CatalogGrid = {
  render: () => (
    <Box sx={ { width: '100%', maxWidth: 1200 } }>
      <Grid container spacing={ 3 }>
        { products.slice(0, 12).map((product) => (
          <Grid key={ product.id } size={ { xs: 6, sm: 4, md: 3 } }>
            <ProductCard
              id={ product.id }
              title={ product.title }
              images={ product.images }
              type={ product.type }
              lux={ product.lux }
              kelvin={ product.kelvin }
              timeValue={ 0.3 }
            />
          </Grid>
        )) }
      </Grid>
    </Box>
  ),
  parameters: { layout: 'padded' },
};

/** 메타 없이 제목만 (최소 표현) */
export const TitleOnly = {
  args: {
    id: demoPairs[2].id,
    title: demoPairs[2].title,
    images: demoPairs[2].images,
    timeValue: 0.2,
  },
  render: (args) => (
    <Box sx={ { width: 280 } }>
      <ProductCard { ...args } />
    </Box>
  ),
};

/** 비율 변형 */
export const RatioVariants = {
  render: () => {
    const pair = demoPairs[3];
    const ratios = ['1/1', '4/5', '3/4', '4/3'];
    return (
      <Stack direction="row" spacing={ 3 } alignItems="flex-start">
        { ratios.map((ratio) => (
          <Box key={ ratio } sx={ { width: 220 } }>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={ { mb: 1, display: 'block', letterSpacing: '0.08em' } }
            >
              ratio: { ratio }
            </Typography>
            <ProductCard
              id={ `${pair.id}-${ratio}` }
              title={ pair.title }
              images={ pair.images }
              type={ pair.type }
              lux={ pair.lux }
              kelvin={ pair.kelvin }
              ratio={ ratio }
              timeValue={ 0.4 }
            />
          </Box>
        )) }
      </Stack>
    );
  },
  parameters: { layout: 'padded' },
};
