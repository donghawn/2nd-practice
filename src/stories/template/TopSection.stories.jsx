import { TopSection } from '../../components/templates/TopSection';
import { content } from '../../data/content';

/** content.hero 의 무드보드 데이터를 hero prop 형태로 정리 */
const heroProps = {
  primaryImage: content.hero.moodboard.hero,
  primaryNightImage: content.hero.moodboard.heroNight,
  secondaryImage: content.hero.moodboard.side,
  secondaryNightImage: content.hero.moodboard.sideNight,
  primaryAlt: 'Lumenstate hero moodboard',
  secondaryAlt: content.hero.moodboard.sideAlt,
  title: content.hero.title,
  tagline: content.hero.subtitle,
};

export default {
  title: 'Template/TopSection',
  component: TopSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## TopSection

랜딩 최상단 영역. \`HeroSection\` 무드보드와 \`BrandValueSection\` 가치 카드 그리드를
세로로 결합한 합성 템플릿입니다.

### 라인 시스템

외곽 \`LineGrid\` (stack mode, gap=0) 가 자식 사이마다 Divider 1px 을 자동으로
삽입합니다. 그 결과 페이지 흐름은 다음과 같이 단일 line system 으로 묶입니다.

\`\`\`
┌─────────────────┬───────────┐
│  HeroSection    │           │  ← HeroSection 내부 LineGrid 라인
│  (primary 8)    │ (sec. 4)  │
└─────────────────┴───────────┘
─────────────────────────────── ← TopSection 의 stack divider
┌────────┬────────┬─────────┐
│ value1 │ value2 │ value3  │  ← BrandValueSection 내부 LineGrid 라인
└────────┴────────┴─────────┘
\`\`\`

### Props 구조

| Prop | 형태 | 전달 대상 |
|------|------|----------|
| \`hero\` | object | HeroSection 으로 spread |
| \`brandValue\` | object | BrandValueSection 으로 spread |

자식 컴포넌트의 모든 prop 을 그대로 통과시키므로, 자세한 옵션은 각각의 스토리 문서를 참조하세요.

### 반응형

- **md 이상**: Hero 가 좌(8) + 우(4) 분할, BrandValueSection 이 가로 3 분할
- **md 미만**: 두 섹션 모두 자동으로 세로 스택, LineGrid 라인은 horizontal 로 전환
        `,
      },
    },
  },
  argTypes: {
    hero: {
      control: 'object',
      description: 'HeroSection 에 spread 될 props 객체',
      table: { type: { summary: 'object' } },
    },
    brandValue: {
      control: 'object',
      description: 'BrandValueSection 에 spread 될 props 객체',
      table: { type: { summary: 'object' } },
    },
  },
};

/** content.hero + content.brandValue 풀 데이터 결합 */
export const Default = {
  args: {
    hero: heroProps,
    brandValue: {
      features: content.brandValue.features,
      title: 'Brand Values',
    },
  },
  render: (args) => <TopSection { ...args } />,
};

/** Hero 의 height 를 줄여 한 화면에 두 섹션이 모두 보이는 형태 */
export const CompactHero = {
  args: {
    hero: { ...heroProps, height: '60vh' },
    brandValue: {
      features: content.brandValue.features,
      title: 'Brand Values',
    },
  },
  render: (args) => <TopSection { ...args } />,
};

/** BrandValueSection 의 제목을 생략한 톤 */
export const NoBrandValueTitle = {
  args: {
    hero: heroProps,
    brandValue: {
      features: content.brandValue.features,
    },
  },
  render: (args) => <TopSection { ...args } />,
};
