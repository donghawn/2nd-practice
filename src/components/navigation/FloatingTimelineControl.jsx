import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Paper from '@mui/material/Paper';
import { Sun, Sunset, Moon, MoonStar } from 'lucide-react';
import { alpha } from '@mui/material/styles';
import { useTimeline } from '../../app/TimelineProvider';

/** 기본 시간 프리셋. hour 값이 exact match일 때 해당 탭이 활성화된다. */
const DEFAULT_PRESETS = [
  { hour: 12, label: '12pm', icon: <Sun size={ 16 } /> },
  { hour: 16, label: '4pm', icon: <Sunset size={ 16 } /> },
  { hour: 20, label: '8pm', icon: <Moon size={ 16 } /> },
  { hour: 24, label: '12am', icon: <MoonStar size={ 16 } /> },
];

/**
 * 현재 hour 에 가장 가까운 프리셋 hour 를 반환.
 * Tabs 의 활성 indicator 가 항상 어딘가에 붙어있도록 한다.
 */
function getNearestPreset(hour, presets) {
  return presets.reduce(
    (acc, p) => (Math.abs(p.hour - hour) < Math.abs(acc - hour) ? p.hour : acc),
    presets[0].hour,
  );
}

/**
 * FloatingTimelineControl
 *
 * 뷰포트 중앙 하단에 항상 떠 있는 시간 지정 네비게이션 바.
 * 4개의 시간 프리셋(Noon / 4pm / 8pm / 12am)을 가로로 나열하고,
 * 클릭 시 전역 `useTimeline()` 의 `hour` 를 해당 시간으로 설정한다.
 *
 * 구성:
 * - 글래스모피즘 컨테이너: `backdrop-filter: blur` + `background.paper` 알파 +
 *   `divider` 알파 보더 → 뒤 배경을 흐려 공간감을 만든다.
 * - 시간대 아이콘: 각 탭에 시간에 맞는 아이콘(해·황혼·초저녁 달·한밤 달).
 * - 현재 활성: hour 에 가장 가까운 프리셋. Tabs 인디케이터로 표시.
 *
 * 라이트·다크 전환은 글로벌 timeline transition 규칙(`.MuiPaper-root` ·
 * `.MuiTypography-root` 등에 걸린 900ms 커브)이 처리한다.
 *
 * Props:
 * @param {Array<{hour:number, label:string, icon:ReactNode}>} presets - 시간 프리셋 목록 [Optional, 기본값: 12·16·20·24 4개]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <FloatingTimelineControl />
 */
export function FloatingTimelineControl({
  presets = DEFAULT_PRESETS,
  sx,
}) {
  const { hour, setHour } = useTimeline();
  const activeHour = getNearestPreset(hour, presets);

  const handleChange = (_, value) => {
    setHour(value);
  };

  return (
    <Paper
      elevation={ 0 }
      sx={ (theme) => ({
        position: 'fixed',
        bottom: { xs: 16, sm: 24, md: 32 },
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: theme.zIndex.appBar + 1,
        px: 2,
        py: 1.25,
        /** 큰 pill 모양으로 글래스 컨테이너의 떠 있는 느낌을 강조 */
        borderRadius: '999px',
        overflow: 'hidden',
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        backgroundColor: alpha(theme.palette.background.paper, 0.55),
        boxShadow: theme.shadows[8],
        '& svg': {
          transition: 'color 900ms cubic-bezier(0.32, 0.72, 0, 1)',
        },
        ...sx,
      }) }
    >
      <Tabs
        value={ activeHour }
        onChange={ handleChange }
        aria-label="time preset"
        variant="standard"
        TabIndicatorProps={ { sx: { display: 'none' } } }
        sx={ {
          minHeight: 56,
          /** indicator 라인 완전 제거 — 활성 구분은 라벨의 컬러/웨이트만으로. */
          '& .MuiTabs-indicator': {
            display: 'none',
          },
          '& .MuiTab-root': {
            minHeight: 56,
            minWidth: 0,
            px: 2.5,
            py: 0.75,
            fontSize: '0.6875rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
            textTransform: 'none',
            color: 'text.secondary',
            transition: 'color 300ms cubic-bezier(0.32, 0.72, 0, 1), font-weight 300ms cubic-bezier(0.32, 0.72, 0, 1)',
            /** 아이콘은 활성 여부와 상관없이 항상 full visibility */
            '& svg': {
              color: 'text.primary',
            },
          },
          /** 활성 구분은 라벨의 프라이머리 컬러 + 볼드만. 밑줄·배경 fill 없음. */
          '& .MuiTab-root.Mui-selected': {
            color: 'text.primary',
            fontWeight: 600,
          },
          /** iconPosition="top" 시 MUI 기본 margin 을 override 해 간격을 4px 로 좁힌다. */
          '& .MuiTab-iconWrapper': {
            marginBottom: '4px !important',
          },
        } }
      >
        { presets.map((p) => (
          <Tab
            key={ p.hour }
            value={ p.hour }
            icon={ p.icon }
            iconPosition="top"
            label={ p.label }
            disableRipple
          />
        )) }
      </Tabs>
    </Paper>
  );
}

export default FloatingTimelineControl;
