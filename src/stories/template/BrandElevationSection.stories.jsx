import { BrandElevationSection } from '../../components/templates/BrandElevationSection';
import { content } from '../../data/content';

export default {
  title: 'Template/BrandElevationSection',
  component: BrandElevationSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## BrandElevationSection

브랜드 elevation 시리즈 비디오들을 가로 스크롤 + 프레임 스크러빙으로 보여주는 섹션입니다.
\`HorizontalScrollContainer\` (세로→가로 변환) 와 \`VideoScrubbing\` (스크롤→비디오 currentTime)
두 인터랙티브 컴포넌트를 결합합니다.

### 동작 방식 (리렌더 0회 설계)

1. \`useMotionValue(0)\` 으로 공유 progress 채널을 생성합니다 — React state 가 아니므로 스크롤 중 섹션이 리렌더되지 않습니다.
2. \`HorizontalScrollContainer\` 의 \`onScrollProgress\` 콜백이 motion value 만 갱신합니다.
3. 슬라이드 i 는 \`useTransform(progress, p => clamp(p * N - i, 0, 1))\` 로 자기 구간 0-1 을 도출합니다 — 슬라이드가 뷰포트 정중앙에 들어오는 구간에서만 스크럽 됩니다.
4. \`VideoScrubbing\` 에 motion value 를 \`progressValue\` prop 으로 직접 주입하면 내부의 IntersectionObserver / scroll listener 가 꺼지고 \`useMotionValueEvent\` 로 \`currentTime\` 만 imperative 갱신됩니다 (이번 작업에서 추가된 모드).

### 데이터 흐름

기본값으로 \`content.brandElevation\` (sectionTitle, sectionSubtitle, slides[3]) 을 사용합니다.
\`slides\` 한 항목은 \`{ id, video, label?, caption? }\` 형태이며, video 는 import 된 mp4 URL.

### 주의

- 한 슬라이드 = 100vw × 100vh, 3 슬라이드면 가로 이동 거리 = 200vw → 세로 스크롤 영역 = 100vh + 200vw 만큼 길어집니다.
- 캡션은 \`mixBlendMode: 'difference'\` 로 비디오 위에서 자동 대비됩니다.
        `,
      },
    },
  },
  argTypes: {
    slides: {
      control: 'object',
      description: '슬라이드 배열 ({ id, video, label?, caption? }[])',
      table: { type: { summary: 'ElevationSlide[]' } },
    },
    title: {
      control: 'text',
      description: '섹션 상단 제목 (가로 스크롤 시작 전 중앙 정렬)',
      table: { type: { summary: 'string' } },
    },
    description: {
      control: 'text',
      description: '제목 아래 한 줄 설명',
      table: { type: { summary: 'string' } },
    },
  },
};

/** content.brandElevation 풀 데이터 (3 슬라이드) */
export const Default = {
  args: {
    slides: content.brandElevation.slides,
    title: content.brandElevation.sectionTitle,
    description: content.brandElevation.sectionSubtitle,
  },
  render: (args) => <BrandElevationSection { ...args } />,
};

/** 캡션 없이 비디오만 — 시퀀스 자체에 집중하는 톤 */
export const VideoOnly = {
  args: {
    slides: content.brandElevation.slides.map(({ id, video }) => ({ id, video })),
    title: content.brandElevation.sectionTitle,
  },
  render: (args) => <BrandElevationSection { ...args } />,
};

/** 첫 두 슬라이드만 사용 — 짧은 시퀀스 변형 */
export const TwoSlides = {
  args: {
    slides: content.brandElevation.slides.slice(0, 2),
    title: content.brandElevation.sectionTitle,
    description: content.brandElevation.sectionSubtitle,
  },
  render: (args) => <BrandElevationSection { ...args } />,
};
