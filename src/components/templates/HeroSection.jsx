import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import LineGrid from '../layout/LineGrid';
import { TimeBlendImage } from '../media/TimeBlendImage';
import RandomRevealText from '../kinetic-typography/RandomRevealText';

/**
 * HeroSection 컴포넌트
 *
 * 랜딩 히어로 무드보드. 두 이미지를 **2:1 비율**로 나란히 배치하고, 사이에는
 * `LineGrid` 의 얇은 구분선이 그어진다.
 *
 * 동작 방식:
 * 1. `LineGrid container` 모드로 12컬럼 Grid 를 구성한다.
 * 2. 좌측 메인 이미지(size=8)가 우측 보조 이미지(size=4)의 두 배 폭을 차지한다.
 * 3. 섹션 높이는 좌측 셀이 결정한다 — 좌측은 `TimeBlendImage` 의 `naturalSize`
 *    모드로 원본 비율대로 높이가 자연 결정. 우측 셀은 fill 모드로 둬서 stretch
 *    된 셀 높이를 이미지가 꽉 채우게 하고 (`objectFit: cover`, 비율 거의
 *    동일하므로 크롭 무시 가능), 좌측과 하단 라인이 정확히 맞물리게 한다 —
 *    `naturalSize` 로 두면 컨테이너가 day 이미지 자연 높이까지만 차지해 셀
 *    하단에 작은 빈 공간이 생기는 문제를 회피.
 * 4. 모바일(md 미만)에서는 두 이미지가 전폭(size=12)으로 세로 스택된다 —
 *    LineGrid 가 구분선 방향도 자동 전환한다.
 *
 * 좌측 셀 상단에는 `title` / `tagline` 을 오버레이할 수 있다 — 디스플레이
 * 세리프(Tiempos) 로 브랜드명을 크게, 바디 폰트로 태그라인을 얹는다. 둘 다
 * `RandomRevealText` (trigger='mount') 로 랜딩 진입 시 blur→sharp 랜덤 reveal
 * 애니메이션이 자동 재생된다 — 타이틀(delay 300ms · stagger 80ms) 이 먼저 드러난
 * 뒤, tagline(delay 1100ms · stagger 40ms) 이 이어진다.
 *
 * 낮/밤 이미지 쌍이 주어지면 공통 `TimeBlendImage` 가 전역 타임라인을 구독해
 * 두 이미지를 블렌드한다. 밤 이미지가 없으면 `TimeBlendImage` 가 낮 이미지만 렌더.
 *
 * Props:
 * @param {string} primaryImage - 좌측 메인 낮 이미지 src [Required]
 * @param {string} primaryNightImage - 좌측 메인 밤 이미지 src [Optional]
 * @param {string} secondaryImage - 우측 보조 낮 이미지 src [Required]
 * @param {string} secondaryNightImage - 우측 보조 밤 이미지 src [Optional]
 * @param {string} primaryAlt - 메인 이미지 대체 텍스트 [Optional, 기본값: '']
 * @param {string} secondaryAlt - 보조 이미지 대체 텍스트 [Optional, 기본값: '']
 * @param {string} title - 좌측 상단 브랜드/헤드라인 [Optional]
 * @param {string} tagline - 제목 아래 한 줄 [Optional]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <HeroSection
 *   primaryImage={ arcLampLiving }
 *   primaryNightImage={ arcLampLivingNight }
 *   secondaryImage={ archLightGallery }
 *   secondaryNightImage={ archLightGalleryNight }
 *   title="Lumenstate"
 *   tagline="Light defines the space."
 * />
 */
const HeroSection = forwardRef(function HeroSection({
  primaryImage,
  primaryNightImage,
  secondaryImage,
  secondaryNightImage,
  primaryAlt = '',
  secondaryAlt = '',
  title,
  tagline,
  sx,
}, ref) {
  return (
    <Box ref={ ref } sx={ { width: '100%', ...sx } }>
      <LineGrid container gap={ 0 }>
        <Grid size={ { xs: 12, md: 8 } } sx={ { position: 'relative' } }>
          <TimeBlendImage
            dayImage={ primaryImage }
            nightImage={ primaryNightImage }
            alt={ primaryAlt }
            naturalSize
            sx={ { backgroundColor: 'background.default' } }
          />
          { (title || tagline) && (
            <Box
              sx={ {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                p: { xs: 3, sm: 4, md: 6, lg: 8 },
                /**
                 * 시멘틱 `text.primary` 를 쓰면 라이트 시간대(12pm 주변)에는 어둡게,
                 * 다크 시간대(12am 주변)에는 밝게 자동 반전돼 두 이미지 모두에서
                 * 브랜드명이 잘 보인다.
                 */
                color: 'text.primary',
                pointerEvents: 'none',
              } }
            >
              { title && (
                <Typography
                  component="h1"
                  sx={ {
                    /**
                     * 브랜드 디스플레이는 테마 타이포 토큰을 그대로 사용 —
                     * xs/sm 은 h4, md 이상은 h1. 폰트패밀리(Tiempos Headline)·
                     * 웨이트·자간·워드스페이싱이 테마 정의대로 상속된다.
                     */
                    typography: { xs: 'h4', md: 'h1' },
                    mb: { xs: 1, md: 2 },
                  } }
                >
                  { /** 랜딩 진입 즉시(mount) 각 글자가 blur→sharp 랜덤 reveal. */ }
                  <RandomRevealText
                    text={ title }
                    trigger="mount"
                    delay={ 300 }
                    stagger={ 80 }
                  />
                </Typography>
              ) }
              { tagline && (
                <Typography
                  variant="body1"
                  sx={ {
                    ml: 1,
                    fontWeight: 400,
                    letterSpacing: '0.01em',
                    opacity: 0.88,
                    fontSize: {
                      xs: '1rem',        // 16px
                      sm: '1.125rem',    // 18px
                      md: '1.375rem',    // 22px
                      lg: '1.5rem',      // 24px
                    },
                  } }
                >
                  { /** 타이틀이 대부분 드러난 뒤 tagline 이 등장하도록 delay 를 늘리고 stagger 는 좁게. */ }
                  <RandomRevealText
                    text={ tagline }
                    trigger="mount"
                    delay={ 1100 }
                    stagger={ 40 }
                  />
                </Typography>
              ) }
            </Box>
          ) }
        </Grid>
        <Grid size={ { xs: 12, md: 4 } } sx={ { display: 'flex' } }>
          <TimeBlendImage
            dayImage={ secondaryImage }
            nightImage={ secondaryNightImage }
            alt={ secondaryAlt }
            sx={ { backgroundColor: 'background.default', flex: 1 } }
          />
        </Grid>
      </LineGrid>
    </Box>
  );
});

export { HeroSection };
export default HeroSection;
