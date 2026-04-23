import { HeroSection } from './HeroSection';
import { content } from '../../data/content';

const { moodboard } = content.hero;

export default {
  title: 'Template/HeroSection',
  component: HeroSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## HeroSection

랜딩 히어로용 2:1 무드보드. 좌측 메인 / 우측 보조 이미지를 \`LineGrid\` 로 엮어,
브랜드의 건축적 프레임 감각을 첫 화면에 심는다. 구분선은 \`text.primary\` 를
따르므로 시간대 전환 시 테마와 함께 톤이 바뀐다.

### 낮/밤 블렌드
\`primaryNightImage\` · \`secondaryNightImage\` 가 주어지면 내부 \`TimeBlendImage\`
가 전역 \`useTimeline()\` 을 구독해 낮↔밤을 부드럽게 블렌드한다. 하단
\`FloatingTimelineControl\` 로 시간대를 바꾸면 이미지와 테마가 같은 곡선으로 흐른다.

### 반응형
- **md 이상**: 좌 8 / 우 4 가로 2:1
- **md 미만**: 각 12, 세로 스택 — LineGrid 가 구분선을 수평 방향으로 자동 전환
        `,
      },
    },
  },
  argTypes: {
    primaryImage: {
      control: 'text',
      description: '좌측 메인 낮 이미지 src',
      table: { type: { summary: 'string' } },
    },
    primaryNightImage: {
      control: 'text',
      description: '좌측 메인 밤 이미지 src',
      table: { type: { summary: 'string' } },
    },
    secondaryImage: {
      control: 'text',
      description: '우측 보조 낮 이미지 src',
      table: { type: { summary: 'string' } },
    },
    secondaryNightImage: {
      control: 'text',
      description: '우측 보조 밤 이미지 src',
      table: { type: { summary: 'string' } },
    },
    primaryAlt: {
      control: 'text',
      description: '메인 이미지 대체 텍스트',
      table: { type: { summary: 'string' }, defaultValue: { summary: '' } },
    },
    secondaryAlt: {
      control: 'text',
      description: '보조 이미지 대체 텍스트',
      table: { type: { summary: 'string' }, defaultValue: { summary: '' } },
    },
    title: {
      control: 'text',
      description: '좌측 상단 브랜드/헤드라인',
      table: { type: { summary: 'string' } },
    },
    tagline: {
      control: 'text',
      description: '제목 아래 한 줄',
      table: { type: { summary: 'string' } },
    },
    height: {
      control: 'text',
      description: '섹션 높이 (CSS 값)',
      table: { type: { summary: 'string' }, defaultValue: { summary: '80vh' } },
    },
    sx: {
      control: 'object',
      description: '외곽 Box 추가 스타일',
      table: { type: { summary: 'object' } },
    },
  },
};

export const Default = {
  args: {
    primaryImage: moodboard.hero,
    primaryNightImage: moodboard.heroNight,
    secondaryImage: moodboard.side,
    secondaryNightImage: moodboard.sideNight,
    primaryAlt: 'Arc lamp in living space',
    secondaryAlt: moodboard.sideAlt,
    title: content.brand.name,
    tagline: content.brand.tagline,
    height: '80vh',
  },
};

/** 뷰포트 전체 높이 — 풀블리드 히어로 */
export const FullBleed = {
  args: {
    primaryImage: moodboard.hero,
    primaryNightImage: moodboard.heroNight,
    secondaryImage: moodboard.side,
    secondaryNightImage: moodboard.sideNight,
    title: content.brand.name,
    tagline: content.brand.tagline,
    height: '100vh',
  },
};

/** 컴팩트 높이 — 섹션 인트로 용도 (오버레이 텍스트 생략) */
export const Compact = {
  args: {
    primaryImage: moodboard.hero,
    primaryNightImage: moodboard.heroNight,
    secondaryImage: moodboard.side,
    secondaryNightImage: moodboard.sideNight,
    height: '420px',
  },
};
