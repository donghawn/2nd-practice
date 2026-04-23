import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Stack from '@mui/material/Stack';
import {
  Sun,
  Sunset,
  Moon,
  MoonStar,
  Sunrise,
  Cloud,
  Star,
  Heart,
  Bookmark,
  Check,
  CircleCheck,
  Eye,
  EyeOff,
  ThumbsUp,
  ArrowRight,
  Search,
  Menu,
  X,
  Plus,
  Minus,
  Settings,
  User,
  ShoppingCart,
  ChevronDown,
} from 'lucide-react';
import {
  DocumentTitle,
  PageContainer,
  SectionTitle,
  TreeNode,
} from '../../components/storybookDocumentation';

export default {
  title: 'Style/Icons',
  parameters: {
    layout: 'padded',
  },
};

/** 갤러리 셀 */
function IconTile({ name, Icon, size = 24, strokeWidth }) {
  return (
    <Stack
      alignItems="center"
      spacing={ 1 }
      sx={ {
        p: 2,
        border: '1px solid',
        borderColor: 'divider',
        minWidth: 104,
      } }
    >
      <Icon size={ size } strokeWidth={ strokeWidth } />
      <Typography variant="caption" sx={ { fontFamily: 'monospace', color: 'text.secondary' } }>
        { name }
      </Typography>
    </Stack>
  );
}

export const Docs = {
  render: () => {
    const iconApi = {
      package: 'lucide-react',
      version: '1.8.0',
      defaults: {
        size: 24,
        strokeWidth: 1,
        color: 'currentColor',
      },
      provider: {
        name: 'LucideProvider',
        injectedAt: 'src/app/TimelineProvider.jsx',
        overrides: { strokeWidth: 1 },
      },
    };

    const commonIcons = [
      { name: 'Sun', Icon: Sun, usage: '낮 · 라이트 모드' },
      { name: 'Sunset', Icon: Sunset, usage: '황혼 · 전환' },
      { name: 'Moon', Icon: Moon, usage: '초저녁 달' },
      { name: 'MoonStar', Icon: MoonStar, usage: '한밤 · 다크 모드' },
      { name: 'Sunrise', Icon: Sunrise, usage: '새벽' },
      { name: 'Cloud', Icon: Cloud, usage: '날씨' },
      { name: 'Star', Icon: Star, usage: '즐겨찾기' },
      { name: 'Heart', Icon: Heart, usage: '좋아요' },
      { name: 'Bookmark', Icon: Bookmark, usage: '저장' },
      { name: 'Check', Icon: Check, usage: '확인' },
      { name: 'CircleCheck', Icon: CircleCheck, usage: '완료' },
      { name: 'Eye', Icon: Eye, usage: '공개' },
      { name: 'EyeOff', Icon: EyeOff, usage: '비공개' },
      { name: 'ThumbsUp', Icon: ThumbsUp, usage: '추천' },
      { name: 'ArrowRight', Icon: ArrowRight, usage: '다음 · 이동' },
      { name: 'Search', Icon: Search, usage: '검색' },
      { name: 'Menu', Icon: Menu, usage: '메뉴' },
      { name: 'X', Icon: X, usage: '닫기' },
      { name: 'Plus', Icon: Plus, usage: '추가' },
      { name: 'Minus', Icon: Minus, usage: '제거' },
      { name: 'Settings', Icon: Settings, usage: '설정' },
      { name: 'User', Icon: User, usage: '사용자' },
      { name: 'ShoppingCart', Icon: ShoppingCart, usage: '장바구니' },
      { name: 'ChevronDown', Icon: ChevronDown, usage: '펼침' },
    ];

    return (
      <>
        <DocumentTitle
          title="Iconography"
          status="Available"
          note="lucide-react — default stroke 1px"
          brandName="Lumenstate"
          systemName="Design System"
          version="1.0"
        />
        <PageContainer>
          <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
            Iconography
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
            `lucide-react` 를 기본 아이콘 시스템으로 사용하며, 전역 `LucideProvider` 를 통해 1px stroke 를 기본값으로 주입한다. 이로써 브랜드의 건축적·절제된 선 무게가 전 UI에 일관되게 적용된다.
          </Typography>

          <SectionTitle title="토큰 구조" description="아이콘 API 요약" />
          <Box sx={ { p: 2, border: '1px solid', borderColor: 'divider', mb: 4 } }>
            { Object.entries(iconApi).map(([key, value]) => (
              <TreeNode key={ key } keyName={ key } value={ value } defaultOpen />
            )) }
          </Box>

          <SectionTitle title="토큰 값" description="프로젝트에서 자주 사용하는 아이콘" />
          <TableContainer sx={ { mb: 4 } }>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={ { fontWeight: 600, width: 72 } }>Icon</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>Name</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>용도</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                { commonIcons.map(({ name, Icon, usage }) => (
                  <TableRow key={ name }>
                    <TableCell>
                      <Icon size={ 20 } />
                    </TableCell>
                    <TableCell sx={ { fontFamily: 'monospace', fontSize: 13 } }>{ name }</TableCell>
                    <TableCell sx={ { color: 'text.secondary' } }>{ usage }</TableCell>
                  </TableRow>
                )) }
              </TableBody>
            </Table>
          </TableContainer>

          <SectionTitle title="사용 예시" description="Named import + 전역 stroke 1px" />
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
{ `// PascalCase named import
import { Sun, Moon, Search } from 'lucide-react';

// 기본: size 24, strokeWidth 1 (LucideProvider), color currentColor
<Sun />

// size 재정의
<Moon size={ 18 } />

// 특정 지점에서만 굵은 stroke
<Search strokeWidth={ 2 } />

// 색상은 parent 의 color 를 상속 → 시멘틱 토큰과 결합
<Box sx={ { color: 'text.primary' } }>
  <Star />
</Box>` }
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
{ `"아이콘은 반드시 lucide-react 에서 named import 해서 사용.
 예: import { Sun, Moon } from 'lucide-react';
 size 지정은 prop 으로 (기본 24). stroke 는 전역 1px 로
 LucideProvider 에서 주입되므로 따로 지정하지 말 것.
 색상은 parent 의 color 를 상속받도록 두고, 필요하면
 sx={{ color: 'text.primary' }} 같은 시멘틱 토큰으로 제어."` }
          </Box>
        </PageContainer>
      </>
    );
  },
};

/** Stroke weight 변형 — 기본 1 대비 다양한 굵기 */
export const StrokeWeights = {
  render: () => (
    <PageContainer>
      <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
        Stroke Weights
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
        기본은 1px 이며, 강조가 필요할 때만 1.5 · 2 를 사용한다. 0.75 는 아주 섬세한 장식용.
      </Typography>

      <SectionTitle title="동일 아이콘 · 다른 굵기" />
      <Stack direction="row" spacing={ 2 } sx={ { mb: 4 } }>
        { [0.75, 1, 1.5, 2].map((w) => (
          <IconTile key={ w } name={ `strokeWidth=${ w }` } Icon={ Sun } size={ 36 } strokeWidth={ w } />
        )) }
      </Stack>

      <SectionTitle title="Gallery — 기본 (1px)" />
      <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
        { [Sun, Sunset, Moon, MoonStar, Star, Heart, Bookmark, Check, Eye, ThumbsUp, Search, Menu, ArrowRight, Settings, User, ShoppingCart].map((Icon, i) => (
          <IconTile key={ i } name={ Icon.displayName || Icon.name || `icon-${ i }` } Icon={ Icon } size={ 28 } />
        )) }
      </Box>
    </PageContainer>
  ),
};
