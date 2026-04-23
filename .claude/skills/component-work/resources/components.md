# Components

Vibe Dictionary 텍소노미 v0.4 기반 분류. 번호는 텍소노미 카테고리 번호.

## 참조 문서

- 전체 텍소노미: `.claude/skills/component-work/resources/taxonomy-v0.4.md`
- 빠른 인덱스: `.claude/skills/component-work/resources/taxonomy-index.md`

새 컴포넌트 생성 시 위 문서에서 해당 카테고리 번호와 컴포넌트 원형을 확인한 후 구현할 것.

---

## 1. Typography — 텍스트 표현과 장식

- FitText: 컨테이너에 맞춤 텍스트 (`components/typography/FitText.jsx`)
- HighlightedTypography: 하이라이트 타이포그래피 (`components/typography/HighlightedTypography.jsx`)
- InlineTypography: 인라인 타이포그래피 (`components/typography/InlineTypography.jsx`)
- StretchedHeadline: 스트레치 헤드라인 (`components/typography/StretchedHeadline.jsx`)
- StyledParagraph: 스타일드 문단 (`components/typography/StyledParagraph.jsx`)
- Title: 타이틀 컴포넌트 (`components/typography/Title.jsx`)
- QuotedContainer: 인용 컨테이너 (`components/typography/QuotedContainer.jsx`)

## 2. Container — 시각적 경계와 그룹핑

- SectionContainer: 페이지 섹션 컨테이너. MUI Container 기반 (`components/container/SectionContainer.jsx`)
- CarouselContainer: 캐로셀 컨테이너 (`components/container/CarouselContainer.jsx`)
- RatioContainer: 비율 기반 컨테이너 (`components/container/RatioContainer.jsx`)

## 3. Card — 독립적 정보 단위

- CardContainer: 카드 기본 컨테이너. variant, padding, elevation (`components/card/CardContainer.jsx`)
- CustomCard: 미디어+콘텐츠 카드. vertical/horizontal/overlay 레이아웃 (`components/card/CustomCard.jsx`)
- ImageCard: 이미지 카드 (`components/card/ImageCard.jsx`)
- MoodboardCard: 무드보드 컬렉션 카드. 2x2 썸네일 그리드 (`components/card/MoodboardCard.jsx`)
- ProductCard: Lumenstate 제품 카드. Day/Night 이미지 쌍을 `TimeBlendImage` 로 위임해 블렌드 — `timeValue` 주면 그 값, 없으면 전역 `useTimeline()` 자동 구독. `data-shared-id`로 공간 전이 지원 (`components/card/ProductCard.jsx`)
- BrandValueCard: 브랜드 가치 1건을 시각화하는 정보 카드. 상단 아이콘(ReactNode 주입) + 영문 타이틀/한 줄 요약 + 한글 상세 설명. CardContainer 위임으로 variant/padding/isInteractive 지원. `content.brandValue.features` 한 항목을 그대로 매핑 (`components/card/BrandValueCard.jsx`)
- Card: MUI Card 컴포넌트 [MUI]

## 4. Media — 이미지, 비디오 표시

- AspectMedia: 비율 기반 미디어 컨테이너 (`components/media/AspectMedia.jsx`)
- ImageCarousel: 이미지 캐로셀 (`components/media/ImageCarousel.jsx`)
- ImageTransition: 이미지 트랜지션 효과 (`components/media/ImageTransition.jsx`)
- CarouselIndicator: 캐로셀 인디케이터 (`components/media/CarouselIndicator.jsx`)
- TimeBlendImage: 낮/밤 이미지 쌍을 전역 타임라인(`useTimeline`)에 맞춰 블렌드. 밤 이미지 opacity = `getTimelineBlend(hour)` 자동 구독, `timeValue` prop 주면 override. `sharedId` 로 Shared Element 전환 대상 지정 가능. ProductCard · HeroSection 등이 공통 사용 (`components/media/TimeBlendImage.jsx`)

## 5. Data Display — 구조화된 데이터 시각화

- Table: MUI Table 컴포넌트 [MUI]

## 6. In-page Navigation — 페이지 내 탐색

- CategoryTab: 카테고리 탭 (`components/in-page-navigation/CategoryTab.jsx`)
- Tabs: MUI Tabs 컴포넌트 [MUI]

## 7. Input & Control — 사용자 입력

- FileDropzone: 파일 드래그&드롭 영역 (`components/input/FileDropzone.jsx`)
- SearchBar: 검색 입력 바 (`components/input/SearchBar.jsx`)
- TagInput: 태그 입력 필드 (`components/input/TagInput.jsx`)
- Button: MUI Button 컴포넌트 [MUI]
- Checkbox: MUI Checkbox 컴포넌트 [MUI]
- Select: MUI Select 컴포넌트 [MUI]
- Switch: MUI Switch 컴포넌트 [MUI]
- TextField: MUI TextField 컴포넌트 [MUI]

## 8. Layout — 공간 배치와 구조

- PhiSplit: 황금비 분할 레이아웃 (`components/layout/PhiSplit.jsx`)
- SplitScreen: 좌우 분할 레이아웃. ratio, stackAt, stackOrder 지원 (`components/layout/SplitScreen.jsx`)
- BentoGrid: 벤토 그리드 레이아웃 (`components/layout/BentoGrid.jsx`)
- LineGrid: 그리드 아이템 사이 1px 라인 자동 삽입 (`components/layout/LineGrid.jsx`)
- FullPageContainer: 전체 페이지 컨테이너 (`components/layout/FullPageContainer.jsx`)
- PageContainer: 반응형 페이지 컨테이너. PC maxWidth 고정, 모바일 100% (`components/layout/PageContainer.jsx`)
- AppShell: 반응형 앱 셸. GNB + 메인 콘텐츠 영역 (`components/layout/AppShell.jsx`)
- StickyAsideCenterLayout: 대칭 3열 그리드. sticky aside + 페이지 정중앙 콘텐츠 + 빈 대칭 칼럼 (`components/layout/StickyAsideCenterLayout.jsx`)
- Grid: MUI Grid 컴포넌트 [MUI]
- Masonry: MUI Masonry 컴포넌트 [MUI]

## 9. Overlay & Feedback — 맥락적 정보 표시

- Dialog: MUI Dialog 컴포넌트 [MUI]

## 10. Navigation (Global) — 페이지 간 이동

- GNB: 반응형 글로벌 네비게이션 바. 데스크탑 메뉴 / 모바일 Drawer (`components/navigation/GNB.jsx`)
- NavMenu: 네비게이션 메뉴 (`components/navigation/NavMenu.jsx`)
- SlidingHighlightMenu: 슬라이딩 하이라이트 메뉴. hover 시 layoutId 기반 인디케이터 이동, background/underline, horizontal/vertical (`components/navigation/SlidingHighlightMenu.jsx`)
- FloatingTimelineControl: 뷰포트 중앙 하단 고정 시간 네비게이션 바 (pill 모양, 외부 보더 없음). 글래스모피즘(backdrop-blur + 알파 배경 + shadow, `borderRadius: 999`) + 4개 시간 프리셋 탭(12pm/4pm/8pm/12am). 아이콘은 lucide-react(Sun·Sunset·Moon·MoonStar) 전역 1px stroke. 4개 아이콘은 항상 full visibility, 활성 탭은 라벨 볼드/프라이머리 컬러만으로 표현 (indicator 라인·배경 fill 없음 — glass 공간감 보존). `useTimeline()` 구독 (`components/navigation/FloatingTimelineControl.jsx`)

## 11. KineticTypography (Interactive) — 텍스트 애니메이션 효과

- RandomRevealText: 랜덤 순서 blur 리빌 타이포그래피. Fisher-Yates 셔플 기반. trigger='mount'|'inview' (IntersectionObserver), delay/stagger/threshold/replay 지원 (`components/kinetic-typography/RandomRevealText.jsx`)
- ScrambleText: 텍스트 스크램블 전환 효과. requestAnimationFrame 기반 (`components/kinetic-typography/ScrambleText.jsx`)
- ScrollRevealText: 스크롤 진행에 따른 텍스트 순차 리빌 (`components/kinetic-typography/ScrollRevealText.jsx`)

## 13. ContentTransition (Interactive) — 섹션 간 전환

- HorizontalScrollContainer: 세로 스크롤→가로 이동 변환 컨테이너. 픽셀 기반 DOM 측정, Framer Motion (`components/content-transition/HorizontalScrollContainer.jsx`)

## 12. Scroll (Interactive) — 스크롤 기반 효과

- VideoScrubbing: 스크롤 기반 비디오 스크러빙. 두 모드 — (a) 자체 측정: `containerRef`/자기 viewport 위치 + `window.scrollY` 로 progress 계산 (기본), (b) 외부 주입: `progressValue` (framer-motion MotionValue) prop 주면 IO/scroll listener 끄고 `useMotionValueEvent` 로 currentTime 만 imperative 갱신 — 가로 스크롤 컨테이너 안에 들어갈 때 사용 (`components/scroll/VideoScrubbing.jsx`)
- ScrollScaleContainer: 뷰포트 노출 비율 연동 스케일 컨테이너. Framer Motion useScroll + useTransform (`components/scroll/ScrollScaleContainer.jsx`)

## 14. Motion (Interactive) — 스토리텔링 모션

- FadeTransition: 기본 opacity 전환 애니메이션. 등장/퇴장 페이드 + 방향 슬라이드, IntersectionObserver 자동 트리거 (`components/motion/FadeTransition.jsx`)
- PerspectiveTransition: 3D 원근 회전 전환. 뒤로 누워있다가 세워지는 효과, CSS perspective + rotateX, IntersectionObserver 자동 트리거 (`components/motion/PerspectiveTransition.jsx`)
- MarqueeContainer: 무한 루프 수평 흐름 컨테이너. CSS keyframes 기반 (`components/motion/MarqueeContainer.jsx`)

## 15. DynamicColor (Interactive) — 동적 색상 변화

- GradientOverlay: Three.js WebGL 스크롤 반응형 그라데이션 배경. Simplex Noise + 필름 그레인 (`components/dynamic-color/GradientOverlay.jsx`)
- GradientOverlayDynamic: Next.js 동적 import 래퍼 (ssr: false). 페이지에서 사용 시 이것을 import (`components/dynamic-color/GradientOverlayDynamic.jsx`)

---

## Common (유틸리티)

- Indicator: 범용 인디케이터 (`common/ui/Indicator.jsx`)
- Placeholder: 스토리 예제용 FPO 플레이스홀더 시스템. Box/Image/Media/Text/Line/Paragraph/Card 서브컴포넌트 (`common/ui/Placeholder.jsx`)
- FilterBar: 필터 바 (`components/templates/FilterBar.jsx`)
- ProductGrid: Lumenstate 제품 카탈로그 그리드. ProductCard를 사용하고 `timeValue`를 전체에 공유, 브레이크포인트별 컬럼 수 커스터마이즈. 필터 변경 시 exit(fade+blur) → move(H→V 축 분리 FLIP) → enter(fade-in) 3단계 900ms 전환 (`components/templates/ProductGrid.jsx`, `useFilterTransition.js`)
- ProductShowcase: 제품 카탈로그 템플릿. 화면 폭 전체를 채우는 2-컬럼(좌 sticky aside `asideSize=2` + 우 main 10/12, `columnSpacing=2`로 좁은 간격), 모바일(md 미만)은 상단 horizontal scrollable tab + 그리드 스택. 직접 Grid 사용(StickyAsideCenterLayout 의존 제거). `title`/`description` 은 그리드 위쪽 중앙 정렬, products 에서 고유 type 자동 추출 (`components/templates/ProductShowcase.jsx`)
- HeroSection: 랜딩 히어로 2:1 무드보드. LineGrid container 로 좌(size=8) 메인 + 우(size=4) 보조 이미지를 분할선과 함께 배치, 모바일(md 미만)은 세로 스택. `primaryImage`+`primaryNightImage` / `secondaryImage`+`secondaryNightImage` 를 주면 `TimeBlendImage` 로 낮↔밤 블렌드. 좌측 상단에 `title` / `tagline` 오버레이 가능 (`components/templates/HeroSection.jsx`)
- BrandValueSection: 브랜드 가치 항목 N개를 LineGrid container 로 12-컬럼 균등 분할해 가로 나열. 각 셀은 BrandValueCard(ghost variant)로 채워 LineGrid 1px 라인만 시각적 구분선이 됨. 기본 데이터는 `content.brandValue.features`, icon 문자열은 lucide-react CircleDot/Repeat/Activity 로 자동 매핑(외부 `iconMap` override 가능). 모바일은 세로 스택 (`components/templates/BrandValueSection.jsx`)
- TopSection: 랜딩 최상단 합성 템플릿. `LineGrid` stack 모드로 HeroSection + BrandValueSection 을 세로 결합, 두 섹션 사이에 Divider 1px 자동 삽입. `hero` / `brandValue` prop 객체를 각 자식에 spread (`components/templates/TopSection.jsx`)
- BrandElevationSection: elevation 시리즈 비디오를 가로 스크롤 + 프레임 스크러빙으로 보여주는 섹션. HorizontalScrollContainer + VideoScrubbing 결합. `useMotionValue(0)` 로 진행도 채널을 만들고 컨테이너의 onScrollProgress 가 motion value 만 갱신 → 슬라이드별 useTransform 으로 자기 구간 0-1 도출 → VideoScrubbing 의 `progressValue` prop 으로 직접 주입 (섹션 자체는 스크롤 중 리렌더 0회). 기본 데이터는 `content.brandElevation.slides` (3 슬라이드, set1/2/3 mp4) (`components/templates/BrandElevationSection.jsx`)

## Page (페이지 단위)

- LandingPage: 랜딩 페이지 풀 합성. TopSection + ProductShowcase 를 세로 결합. 내부에서 `useTimeline()` hour → `getTimelineBlend(hour)` 로 timeValue 도출 후 ProductShowcase 에 직접 주입(기본 0 회피), Hero 의 TimeBlendImage 는 hook 자동 구독. 기본 데이터로 `content.hero`/`content.brandValue.features`/`data/products` 사용, prop 으로 override 가능. App.jsx `/` 라우트에 마운트됨 (`components/page/LandingPage.jsx`)
