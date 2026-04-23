import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import {
  DocumentTitle,
  PageContainer,
  SectionTitle,
  TreeNode,
} from '../../components/storybookDocumentation';
import { useTimeline } from '../../app/TimelineProvider';

export default {
  title: 'Style/Timeline',
  parameters: {
    layout: 'padded',
  },
};

/** hour 값에 따른 현재 상태 라벨 */
function getPhaseLabel(hour) {
  if (hour <= 12) return '라이트 고정';
  if (hour >= 24) return '다크 고정';
  return '전환 구간';
}

export const Docs = {
  render: () => {
    const tokenStructure = {
      timeline: {
        range: { min: 0, max: 24 },
        zones: {
          light: '0 ~ 12시',
          transition: '12시 ~ 24시 (pow 0.4 ease-in)',
          dark: '24시',
        },
        interpolates: [
          'palette.background',
          'palette.text',
          'palette.divider',
          'palette.action',
          'palette.primary',
          'palette.common',
          'palette.grey',
          'shadows',
        ],
        fixed: [
          'typography',
          'spacing',
          'shape',
          'palette.secondary (Accent)',
          'palette.error / warning / info / success',
        ],
      },
    };

    return (
      <>
        <DocumentTitle
          title="Timeline Theme"
          status="Available"
          note="Hour-driven palette interpolation between light and dark themes"
          brandName="Lumenstate"
          systemName="Design System"
          version="1.0"
        />
        <PageContainer>
          <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
            Timeline Theme
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
            하루의 시간(0~24)을 전역 상태로 두고 그 값에 따라 MUI 테마의 팔레트·그림자를 보간하여, 사이트 전체가 하나의 "시간의 결"을 공유하게 한다.
          </Typography>

          <SectionTitle title="토큰 구조" description="Timeline 테마 팩토리가 참조하는 구간·보간 대상" />
          <Box sx={ { p: 2, border: '1px solid', borderColor: 'divider', mb: 4 } }>
            { Object.entries(tokenStructure).map(([key, value]) => (
              <TreeNode key={ key } keyName={ key } value={ value } defaultOpen />
            )) }
          </Box>

          <SectionTitle title="토큰 값" description="주요 시간대의 동작" />
          <TableContainer sx={ { mb: 4 } }>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={ { fontWeight: 600 } }>Hour</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>Mode</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>처리</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>설명</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell sx={ { fontFamily: 'monospace' } }>0 ~ 12</TableCell>
                  <TableCell sx={ { fontFamily: 'monospace' } }>light</TableCell>
                  <TableCell>defaultTheme 고정</TableCell>
                  <TableCell>정오까지 라이트 테마 그대로 반환.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={ { fontFamily: 'monospace' } }>12 ~ 24</TableCell>
                  <TableCell sx={ { fontFamily: 'monospace' } }>light → dark</TableCell>
                  <TableCell>ease-in 보간 (pow 0.4)</TableCell>
                  <TableCell>정오 ~ 자정. `t = ((hour-12)/12)^0.4` 로 front-load 전환. 16시에 이미 t≈0.66 (저녁 느낌), 20시 t≈0.85, 24시 t=1.0.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={ { fontFamily: 'monospace' } }>24</TableCell>
                  <TableCell sx={ { fontFamily: 'monospace' } }>dark</TableCell>
                  <TableCell>darkTheme 고정</TableCell>
                  <TableCell>자정. 다크 테마 그대로 반환.</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <SectionTitle title="사용 예시" description="TimelineProvider 배선과 useTimeline 훅 사용" />
          <Box
            component="pre"
            sx={ {
              backgroundColor: 'grey.100',
              p: 2,
              mb: 4,
              fontSize: 12,
              fontFamily: 'monospace',
              overflow: 'auto',
            } }
          >
{ `// 루트 배선
import { TimelineProvider } from './app/TimelineProvider';

<TimelineProvider initialHour={ 12 }>
  <App />
</TimelineProvider>

// 하위 컴포넌트에서 구독/조작
import { useTimeline } from './app/TimelineProvider';

const { hour, setHour } = useTimeline();
setHour(18);  // 전환 구간 중간값` }
          </Box>

          <SectionTitle title="Vibe Coding Prompt" description="AI 코딩 도구에서 활용할 수 있는 프롬프트 예시" />
          <Box
            component="pre"
            sx={ {
              backgroundColor: 'grey.900',
              color: 'grey.100',
              p: 2,
              fontSize: 12,
              fontFamily: 'monospace',
              overflow: 'auto',
            } }
          >
{ `"useTimeline 훅으로 현재 hour를 구독해서 타임라인 슬라이더 컴포넌트를 만들어줘.
 12~24 범위, 0.1 단위, 변경 시 setHour로 전역 시간을 갱신.
 팔레트 색은 hard-coded 말고 text.primary / background.paper 같은 시멘틱 토큰만 써서
 다크 전환 구간에서도 자연스럽게 따라오도록 해줘."` }
          </Box>
        </PageContainer>
      </>
    );
  },
};

export const Playground = {
  render: () => {
    const { hour, setHour } = useTimeline();
    return (
      <PageContainer>
        <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
          Timeline Playground
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
          슬라이더로 hour 값을 바꾸면 전역 테마가 900ms 곡선으로 전환된다. 배경·텍스트·디바이더·그림자가 함께 흐르는지 눈으로 검증한다.
        </Typography>

        <SectionTitle title="Controller" description={ `현재: ${ hour.toFixed(1) }시 — ${ getPhaseLabel(hour) }` } />
        <Box sx={ { maxWidth: 480, mb: 4 } }>
          <Slider
            value={ hour }
            min={ 0 }
            max={ 24 }
            step={ 0.1 }
            marks={ [
              { value: 12, label: '12' },
              { value: 16, label: '16' },
              { value: 20, label: '20' },
              { value: 24, label: '24' },
            ] }
            onChange={ (_, v) => setHour(v) }
            aria-label="hour"
          />
        </Box>

        <SectionTitle title="Surface samples" description="Paper · Card · Input · Chip · Typography 가 함께 따라오는지" />
        <Stack spacing={ 3 } sx={ { maxWidth: 640 } }>
          <Paper sx={ { p: 3 } }>
            <Typography variant="h6" sx={ { mb: 1 } }>Paper surface</Typography>
            <Typography variant="body2" color="text.secondary">
              background.paper / text.primary / text.secondary 가 동시에 흐른다.
            </Typography>
            <Divider sx={ { my: 2 } } />
            <Stack direction="row" spacing={ 1 } alignItems="center">
              <Chip label="Chip" />
              <Chip label="Outlined" variant="outlined" />
              <Chip label="Disabled" disabled />
            </Stack>
          </Paper>

          <Paper sx={ { p: 3 } }>
            <Typography variant="h6" sx={ { mb: 1 } }>Input surface</Typography>
            <Stack spacing={ 2 }>
              <TextField variant="standard" label="Standard (underline)" placeholder="값을 입력" />
              <TextField variant="outlined" label="Outlined" placeholder="값을 입력" />
            </Stack>
          </Paper>
        </Stack>
      </PageContainer>
    );
  },
};
