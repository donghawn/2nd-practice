import { LandingPage } from '../../components/page/LandingPage';

export default {
  title: 'Page/LandingPage',
  component: LandingPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## LandingPage

Lumenstate 랜딩 페이지의 풀 합성. 다음 두 섹션을 세로로 결합합니다.

1. **TopSection** — \`HeroSection\` (2:1 무드보드) + \`BrandValueSection\` (LineGrid 가치 카드 3분할)
2. **ProductShowcase** — 좌측 vertical/모바일 horizontal 타입 필터 + 중앙 \`ProductGrid\`

### Timeline 연동

내부에서 \`useTimeline()\` hour 을 \`getTimelineBlend(hour)\` 로 변환해 timeValue 를 도출합니다.

- HeroSection 의 TimeBlendImage 는 hook 으로 자동 구독 → hour 만 바뀌면 무드보드가 같이 흐릅니다.
- ProductShowcase 는 timeValue prop 으로 직접 주입 (기본 0 회피).

하단 FloatingTimelineControl(앱 셸 레벨) 에서 hour 을 바꾸면 hero 무드보드 + 제품 카드의 낮↔밤 블렌드가 동시에 흐릅니다.

### 데이터 출처

| 영역 | 기본 데이터 | Override prop |
|------|-----------|---------------|
| Hero 이미지/타이틀 | \`content.hero\` | \`hero\` |
| Brand Value 카드 | \`content.brandValue.features\` | \`brandValue\` |
| 제품 그리드 | \`data/products\` | \`products\` |
| ProductShowcase 옵션 | \`content.products.sectionTitle\` 등 | \`productShowcase\` |
        `,
      },
    },
  },
  argTypes: {
    hero: {
      control: 'object',
      description: 'TopSection.hero override',
      table: { type: { summary: 'object' } },
    },
    brandValue: {
      control: 'object',
      description: 'TopSection.brandValue override',
      table: { type: { summary: 'object' } },
    },
    products: {
      control: 'object',
      description: 'ProductShowcase 에 전달할 제품 배열',
      table: { type: { summary: 'Product[]' } },
    },
    productShowcase: {
      control: 'object',
      description: 'ProductShowcase 추가 props (initialType, gridColumns 등)',
      table: { type: { summary: 'object' } },
    },
  },
};

/** 기본 — content + data/products 풀 데이터 */
export const Default = {
  render: (args) => <LandingPage { ...args } />,
};

/** 초기 필터를 Stand 로 지정 */
export const PreselectedStand = {
  args: {
    productShowcase: { initialType: 'stand' },
  },
  render: (args) => <LandingPage { ...args } />,
};

/** Hero 의 height 를 줄여 한 화면에 더 많은 섹션이 보이는 형태 */
export const CompactHero = {
  args: {
    hero: { height: '60vh' },
  },
  render: (args) => <LandingPage { ...args } />,
};
