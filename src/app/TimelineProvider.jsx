import { createContext, useContext, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LucideProvider } from 'lucide-react';
import { createTimelineTheme } from '../styles/themes/createTimelineTheme';

const TimelineContext = createContext(null);

/**
 * TimelineProvider
 *
 * 하루의 시간(0~24)을 전역 상태로 두고, 그 값에 따라 MUI 테마를 전환한다.
 * 12~16시=라이트, 20~24시=다크, 16~20시는 두 테마를 선형 보간한다.
 *
 * 같은 Provider 트리 안의 모든 UI는 `useTimeline()` 훅으로 현재 시간을 구독하거나
 * `setHour`로 조작할 수 있다.
 *
 * Props:
 * @param {number} initialHour - 초기 시간 (0~24) [Optional, 기본값: 12]
 * @param {React.ReactNode} children - Provider 하위로 배치될 트리 [Required]
 *
 * Example usage:
 * <TimelineProvider initialHour={ 12 }>
 *   <App />
 * </TimelineProvider>
 */
export function TimelineProvider({ initialHour = 12, children }) {
  const [hour, setHour] = useState(initialHour);
  const theme = useMemo(() => createTimelineTheme(hour), [hour]);
  const value = useMemo(() => ({ hour, setHour }), [hour]);

  return (
    <TimelineContext.Provider value={ value }>
      <ThemeProvider theme={ theme }>
        <LucideProvider strokeWidth={ 1 }>
          <CssBaseline />
          { children }
        </LucideProvider>
      </ThemeProvider>
    </TimelineContext.Provider>
  );
}

/**
 * 전역 시간 값 접근 훅.
 *
 * @returns {{ hour: number, setHour: (h: number) => void }}
 */
export function useTimeline() {
  const ctx = useContext(TimelineContext);
  if (!ctx) {
    throw new Error('useTimeline must be used within TimelineProvider');
  }
  return ctx;
}

export default TimelineProvider;
