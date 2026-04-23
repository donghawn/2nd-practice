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

브랜드 elevation 시리즈 비디오들을 가로 스크롤 시퀀스로 보여주는 섹션입니다.
\`HorizontalScrollContainer\` (세로→가로 변환) 안에 슬라이드마다 \`<video>\` 를
\`autoPlay loop muted playsInline\` 으로 자동 재생 — 스크롤 위치와 무관하게 배경
무비처럼 계속 루프합니다.

### 데이터 흐름

기본값으로 \`content.brandElevation.slides\` (3 슬라이드) 를 사용합니다.
\`slides\` 한 항목은 \`{ id, video }\` 형태이며, video 는 import 된 mp4 URL.

### 주의

- 한 슬라이드 = 100vw × 100vh, 슬라이드 간 간격 0px, 3 슬라이드면 가로 이동 거리 = 200vw → 세로 스크롤 영역 = 100vh + 200vw 만큼 길어집니다.
- 비디오는 모두 \`muted\` + \`autoPlay\` 이므로 모바일 브라우저 정책도 통과합니다.
        `,
      },
    },
  },
  argTypes: {
    slides: {
      control: 'object',
      description: '슬라이드 배열 ({ id, video }[])',
      table: { type: { summary: 'ElevationSlide[]' } },
    },
  },
};

/** content.brandElevation 풀 데이터 (3 슬라이드) */
export const Default = {
  args: {
    slides: content.brandElevation.slides,
  },
  render: (args) => <BrandElevationSection { ...args } />,
};

/** 첫 두 슬라이드만 사용 — 짧은 시퀀스 변형 */
export const TwoSlides = {
  args: {
    slides: content.brandElevation.slides.slice(0, 2),
  },
  render: (args) => <BrandElevationSection { ...args } />,
};
