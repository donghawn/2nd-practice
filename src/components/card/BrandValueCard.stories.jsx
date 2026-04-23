import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { CircleDot, Repeat, Activity } from 'lucide-react';
import { BrandValueCard } from './BrandValueCard';
import { content } from '../../data/content';

/** content.brandValue.features 의 icon 문자열 → lucide-react ReactNode 매핑 */
const ICON_MAP = {
  CircleDot: <CircleDot strokeWidth={ 1 } />,
  Repeat: <Repeat strokeWidth={ 1 } />,
  Activity: <Activity strokeWidth={ 1 } />,
};

const sample = content.brandValue.features[0];

export default {
  title: 'Component/3. Card/BrandValueCard',
  component: BrandValueCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## BrandValueCard

브랜드 가치(value) 한 건을 시각화하는 정보 카드입니다.
상단 아이콘 + 영문 제목/한 줄 요약 + 한글 상세 설명 구조이며,
\`CardContainer\` 위에 얇게 올려진 specialization 입니다.

### 데이터 흐름

\`src/data/content.js\` 의 \`content.brandValue.features\` 한 항목을 그대로 매핑할 수 있도록 설계되었습니다.
\`icon\` prop 은 ReactNode 이므로 consumer 가 원하는 아이콘 라이브러리(lucide-react, @mui/icons-material 등)에서 해석한 컴포넌트를 주입합니다.

### 레이아웃

- 상단: 아이콘 (1px stroke 권장 — 브랜드 톤)
- 중앙: 영문 타이틀(h6) + 한 줄 요약(body2/secondary)
- 하단: 한글 상세 설명(body2/secondary, lineHeight 1.7) — 카드가 stretch 될 때 \`mt: auto\` 로 바닥 정렬되어 그리드 내 카드 높이가 달라도 정렬이 유지됩니다.
        `,
      },
    },
  },
  argTypes: {
    icon: {
      control: false,
      description: '상단에 표시할 아이콘 ReactNode',
      table: { type: { summary: 'node' } },
    },
    title: {
      control: 'text',
      description: '타이틀',
      table: { type: { summary: 'string' } },
    },
    description: {
      control: 'text',
      description: '한 줄 짧은 설명',
      table: { type: { summary: 'string' } },
    },
    detailedDescription: {
      control: 'text',
      description: '상세 설명 (한글 권장)',
      table: { type: { summary: 'string' } },
    },
    iconSize: {
      control: { type: 'number', min: 16, max: 64 },
      description: '아이콘 크기(px)',
      table: { type: { summary: 'number' }, defaultValue: { summary: '28' } },
    },
    variant: {
      control: 'select',
      options: ['outlined', 'elevation', 'ghost', 'filled'],
      description: 'CardContainer variant',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'outlined' } },
    },
    padding: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
      description: 'CardContainer padding',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'lg' } },
    },
    isInteractive: {
      control: 'boolean',
      description: 'hover 인터랙션 활성화',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    onClick: {
      action: 'clicked',
      description: '클릭 핸들러',
      table: { type: { summary: 'function' } },
    },
  },
};

/** 단일 카드 — content.brandValue.features[0] 을 그대로 사용 */
export const Default = {
  args: {
    icon: <CircleDot strokeWidth={ 1 } />,
    title: sample.title,
    description: sample.description,
    detailedDescription: sample.detailedDescription,
    iconSize: 28,
    variant: 'outlined',
    padding: 'lg',
    isInteractive: false,
  },
  render: (args) => (
    <Box sx={ { width: 320 } }>
      <BrandValueCard { ...args } />
    </Box>
  ),
};

/** content.brandValue.features 전체를 가로로 나열 — 실제 사용 형태 미리보기 */
export const FromContent = {
  render: () => (
    <Stack
      direction={ { xs: 'column', md: 'row' } }
      spacing={ 2 }
      sx={ { alignItems: 'stretch', maxWidth: 1080 } }
    >
      { content.brandValue.features.map((f) => (
        <Box
          key={ f.id }
          sx={ { width: { xs: '100%', md: 320 }, display: 'flex' } }
        >
          <BrandValueCard
            icon={ ICON_MAP[f.icon] }
            title={ f.title }
            description={ f.description }
            detailedDescription={ f.detailedDescription }
            sx={ { flex: 1 } }
          />
        </Box>
      )) }
    </Stack>
  ),
};
