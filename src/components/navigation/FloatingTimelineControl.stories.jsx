import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FloatingTimelineControl } from './FloatingTimelineControl';

export default {
  title: 'Component/10. Navigation/FloatingTimelineControl',
  component: FloatingTimelineControl,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## FloatingTimelineControl

뷰포트 중앙 하단에 항상 떠 있는 **시간 지정 네비게이션 바**.
4개의 시간 프리셋(Noon / 4pm / 8pm / 12am)을 탭 형태로 나열하며, 클릭하면
전역 \`useTimeline()\` 의 \`hour\` 를 해당 시간으로 설정한다.

### 구성

- **탭별 시간대 아이콘**: 12=Sun, 16=Twilight, 20=Bedtime(초저녁 달), 24=DarkMode(깊은 밤). 4개 아이콘은 활성 여부와 무관하게 항상 \`text.primary\` 로 full visibility.
- **활성 표시**: 현재 hour 와 가장 가까운 프리셋에 indicator 라인 + 라벨 볼드 + subtle 배경 fill.
- **글래스모피즘**: \`backdrop-filter: blur(16px) saturate(180%)\` + \`background.paper\` 55% 알파 + \`divider\` 60% 알파 보더.

### 전역 상호작용

- \`useTimeline()\` 을 구독/조작하므로 **반드시 \`TimelineProvider\` 하위에 배치** (Storybook preview decorator · 앱 루트에 이미 주입됨).
- 배경·텍스트·아이콘 색상은 글로벌 timeline transition(900ms cubic-bezier)이 자동 처리.
        `,
      },
    },
  },
  argTypes: {
    presets: {
      control: 'object',
      description: '시간 프리셋 목록 `[{ hour, label, icon }]`',
      table: { type: { summary: 'Array<{hour,label,icon}>' } },
    },
    sx: {
      control: 'object',
      description: '추가 스타일',
      table: { type: { summary: 'object' } },
    },
  },
};

/** 뒤 배경을 채워 backdrop-blur 의 공간감을 드러낸다. */
const StageBackdrop = () => (
  <Box
    sx={ {
      position: 'fixed',
      inset: 0,
      zIndex: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gridTemplateRows: 'repeat(6, 1fr)',
      pointerEvents: 'none',
    } }
  >
    { Array.from({ length: 36 }).map((_, i) => (
      <Box
        key={ i }
        sx={ {
          border: '1px solid',
          borderColor: 'divider',
          opacity: 0.4,
        } }
      />
    )) }
  </Box>
);

export const Default = {
  render: () => (
    <Box sx={ { position: 'relative', minHeight: '100vh', bgcolor: 'background.default' } }>
      <StageBackdrop />
      <Box sx={ { position: 'relative', zIndex: 1, p: 4 } }>
        <Typography variant="h6" sx={ { mb: 1 } }>Preview canvas</Typography>
        <Typography variant="body2" color="text.secondary">
          하단 탭을 클릭하면 전역 테마가 따라 바뀐다.
        </Typography>
      </Box>
      <FloatingTimelineControl />
    </Box>
  ),
};
