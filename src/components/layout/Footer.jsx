import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/** 현재 연도 — 브라우저/SSR 모두 안전한 고정 파생 */
const CURRENT_YEAR = new Date().getFullYear();

/** 컬럼용 섹션 제목 */
function ColumnTitle({ children }) {
  return (
    <Typography
      variant="overline"
      sx={ {
        display: 'block',
        mb: 1.5,
        color: 'text.secondary',
        letterSpacing: '0.14em',
        fontWeight: 600,
      } }
    >
      { children }
    </Typography>
  );
}

/** 푸터 링크 공통 스타일 — 라우터 링크 / 외부 링크 모두 취급 */
const linkSx = {
  display: 'inline-block',
  fontSize: '0.875rem',
  color: 'text.primary',
  textDecoration: 'none',
  letterSpacing: '0.01em',
  transition: 'color 200ms ease',
  '&:hover': { color: 'text.secondary' },
};

/**
 * Footer 컴포넌트
 *
 * 랜딩/상세 등 관람 모드 하단에 공통 배치되는 브랜드 푸터. "마케팅 톤" 이
 * 아닌 편집 지면 느낌을 유지하기 위해 3-컬럼 텍스트 링크 + 얇은 Divider +
 * 카피라이트 한 줄 로만 구성된다.
 *
 * 레이아웃:
 * 1. 상단 3-컬럼 (모바일은 세로 스택) — Brand 소개 / Explore(내부 라우트) /
 *    Follow(외부 링크 플레이스홀더).
 * 2. Divider 1px.
 * 3. 하단: © {year} Lumenstate (좌) + 보조 inline 링크(우).
 *
 * Props:
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <Footer />
 */
const Footer = forwardRef(function Footer({ sx }, ref) {
  return (
    <Box
      ref={ ref }
      component="footer"
      sx={ {
        mt: 'auto',
        px: { xs: 3, sm: 4, md: 6, lg: 8 },
        py: { xs: 6, md: 8 },
        borderTop: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        ...sx,
      } }
    >
      <Box sx={ { maxWidth: 1200, mx: 'auto' } }>
        <Box
          sx={ {
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr' },
            gap: { xs: 4, md: 6 },
            mb: { xs: 5, md: 7 },
          } }
        >
          {/* Brand */}
          <Box>
            <Typography
              variant="overline"
              sx={ {
                display: 'block',
                letterSpacing: '0.22em',
                fontWeight: 700,
                color: 'text.primary',
                mb: 1.5,
              } }
            >
              Lumenstate
            </Typography>
            <Typography
              variant="body2"
              sx={ {
                color: 'text.secondary',
                lineHeight: 1.7,
                maxWidth: 420,
              } }
            >
              Lighting, in time. 같은 공간이 낮과 밤을 오가며 건네는 빛의 결을
              다룹니다.
            </Typography>
          </Box>

          {/* Explore — internal routes */}
          <Box>
            <ColumnTitle>Explore</ColumnTitle>
            <Stack spacing={ 1 }>
              <Link component={ RouterLink } to="/" sx={ linkSx }>
                Products
              </Link>
              <Link component={ RouterLink } to="/checkout" sx={ linkSx }>
                Checkout
              </Link>
            </Stack>
          </Box>

          {/* Follow — external placeholders */}
          <Box>
            <ColumnTitle>Follow</ColumnTitle>
            <Stack spacing={ 1 }>
              <Link
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                sx={ linkSx }
              >
                Instagram
              </Link>
              <Link href="mailto:hello@lumenstate.example" sx={ linkSx }>
                Contact
              </Link>
            </Stack>
          </Box>
        </Box>

        <Divider />

        <Box
          sx={ {
            mt: 3,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          } }
        >
          <Typography
            variant="caption"
            sx={ { color: 'text.secondary', letterSpacing: '0.04em' } }
          >
            © { CURRENT_YEAR } Lumenstate. All rights reserved.
          </Typography>
          <Stack
            direction="row"
            spacing={ 3 }
            sx={ { '& a': { ...linkSx, fontSize: '0.75rem', color: 'text.secondary' } } }
          >
            <Link href="#" underline="none">Privacy</Link>
            <Link href="#" underline="none">Terms</Link>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
});

export { Footer };
export default Footer;
