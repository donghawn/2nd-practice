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
- ProductCard: Lumenstate 제품 카드. Day/Night 이미지 쌍을 `TimeBlendImage` 로 위임해 블렌드 — `timeValue` 주면 그 값, 없으면 전역 `useTimeline()` 자동 구독. `data-shared-id`와 `layoutId={ sharedKey }` 를 함께 전달해 ProductGallery 와 framer-motion layout 전이(공간 전이) 연결 (`components/card/ProductCard.jsx`)
- BrandValueCard: 브랜드 가치 1건을 시각화하는 정보 카드. 상단 아이콘(ReactNode 주입) + 영문 타이틀/한 줄 요약 + 한글 상세 설명. CardContainer 위임으로 variant/padding/isInteractive 지원. `content.brandValue.features` 한 항목을 그대로 매핑 (`components/card/BrandValueCard.jsx`)
- Card: MUI Card 컴포넌트 [MUI]

## 4. Media — 이미지, 비디오 표시

- AspectMedia: 비율 기반 미디어 컨테이너 (`components/media/AspectMedia.jsx`)
- ImageCarousel: 이미지 캐로셀 (`components/media/ImageCarousel.jsx`)
- ImageTransition: 이미지 트랜지션 효과 (`components/media/ImageTransition.jsx`)
- CarouselIndicator: 캐로셀 인디케이터 (`components/media/CarouselIndicator.jsx`)
- TimeBlendImage: 낮/밤 이미지 쌍을 전역 타임라인(`useTimeline`)에 맞춰 블렌드. 밤 이미지 opacity = `getTimelineBlend(hour)` 자동 구독, `timeValue` prop 주면 override. 두 사이징 모드 — (a) 기본(fill): 두 이미지 모두 absolute + `objectFit: cover` 로 상위 셀 채움, (b) `naturalSize` prop: day 이미지가 normal flow 로 원본 비율 기준 높이를 결정하고 night 이미지가 그 위에 absolute 오버레이(crop/letterbox 없음). `sharedId` 로 `data-shared-id` 속성 부여, `layoutId` prop 주면 외곽을 `motion.create(Box)` 로 래핑해 같은 layoutId 를 가진 요소와 framer-motion layout 전이(위치·크기 자동 보간) — ProductCard ↔ ProductGallery 공간 전이 구현. ProductCard · HeroSection 등이 공통 사용 (`components/media/TimeBlendImage.jsx`)

## 5. Data Display — 구조화된 데이터 시각화

- Table: MUI Table 컴포넌트 [MUI]

## 6. In-page Navigation — 페이지 내 탐색

- CategoryTab: 카테고리 탭 (`components/in-page-navigation/CategoryTab.jsx`)
- Tabs: MUI Tabs 컴포넌트 [MUI]

## 7. Input & Control — 사용자 입력

- FileDropzone: 파일 드래그&드롭 영역 (`components/input/FileDropzone.jsx`)
- SearchBar: 검색 입력 바 (`components/input/SearchBar.jsx`)
- TagInput: 태그 입력 필드 (`components/input/TagInput.jsx`)
- OptionGroup: 라벨 + 단일선택 옵션 그룹. 라디오 시멘틱(role="radiogroup"/"radio") 유지. 시각은 MUI `Chip` 의 `variant="outlined"` 상시 유지(보더 기반) + 완전 라운드(borderRadius 999 pill 셰이프). 선택 시 보더·글씨 모두 `text.primary`(타임라인 테마 자동 반전 — 라이트=검정 / 다크=흰색, 어두운 밤 배경에서도 보더가 또렷하게 드러남), 비선택은 `divider` 보더 + `text.secondary`. 배경 채움 없이 보더만으로 상태를 표현해 편집-지면 톤 유지. 제품 상세의 Glass/Hardware/Height 선택에 사용 (`components/input/OptionGroup.jsx`)
- QuantityStepper: `-` / 수량 / `+` 미니 스테퍼. min/max clamp(기본 1~99), 경계에서 버튼 자동 disable, lucide-react Minus/Plus 아이콘 전역 1px stroke (`components/input/QuantityStepper.jsx`)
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
- AppShell: 반응형 앱 셸. 기본값만으로 완결된 Lumenstate 헤더/푸터 렌더 — `logo` 기본값은 Lumenstate 워드마크 링크로, 브랜드 디스플레이 세리프(Tiempos Headline — `theme.typography.h1.fontFamily` 참조)로 렌더돼 body 폰트(Pretendard) 와 구분된다. `headerPersistent` 기본값은 **페이지-aware** `<DefaultHeaderActions />`(matchPath 로 `/product/:id` 인 경우 "All products" 백링크 노출 + 항상 `CartButton`). `hasFooter` 기본 true 로 하단에 `<Footer />` 자동 배치. 기본값은 `useLocation`/`useCart` 훅 의존이므로 Router+CartProvider 밖에서는 `logo={...}`/`headerPersistent={null}`/`hasFooter={false}` 로 override (`components/layout/AppShell.jsx`)
- Footer: 브랜드 편집 지면 톤 푸터. 3-컬럼 (Brand 소개 / Explore 내부 라우트 / Follow 외부 플레이스홀더) + Divider + `© YEAR Lumenstate` 카피라이트. 모바일은 2-col 또는 1-col 스택, `mt: auto` 로 메인 하단에 붙음 (`components/layout/Footer.jsx`)
- CheckoutLayout: 체크아웃 전용 격리 셸. GNB/타임라인/CartDrawer 전부 제거, 상단 중앙 Lumenstate 워드마크만 노출 (로고 클릭 → `/`). React Router `<Outlet />` 기반 layout route 로 사용 — UX 문서 시나리오 3 "집중된 체크아웃" 직구현 (`components/layout/CheckoutLayout.jsx`)
- StickyAsideCenterLayout: 대칭 3열 그리드. sticky aside + 페이지 정중앙 콘텐츠 + 빈 대칭 칼럼 (`components/layout/StickyAsideCenterLayout.jsx`)
- Grid: MUI Grid 컴포넌트 [MUI]
- Masonry: MUI Masonry 컴포넌트 [MUI]

## 9. Overlay & Feedback — 맥락적 정보 표시

- CartDrawer: 우측 슬라이드 장바구니 패널. MUI Drawer(anchor="right", `ModalProps.keepMounted`). `useCart()` 구독으로 items/isDrawerOpen 바인딩, 아이템 썸네일(낮 이미지) + 옵션 요약(PRODUCT_OPTIONS 역인덱싱) + QuantityStepper + Remove, 빈 상태 메시지, Checkout 버튼(onCheckout 미전달 시 disabled). xs 에서는 100% 폭, sm 이상 `width` prop (`components/overlay-feedback/CartDrawer.jsx`)
- Dialog: MUI Dialog 컴포넌트 [MUI]

## 10. Navigation (Global) — 페이지 간 이동

- GNB: 반응형 글로벌 네비게이션 바. 데스크탑 메뉴 / 모바일 Drawer (`components/navigation/GNB.jsx`)
- NavMenu: 네비게이션 메뉴 (`components/navigation/NavMenu.jsx`)
- SlidingHighlightMenu: 슬라이딩 하이라이트 메뉴. hover 시 layoutId 기반 인디케이터 이동, background/underline, horizontal/vertical (`components/navigation/SlidingHighlightMenu.jsx`)
- FloatingTimelineControl: 뷰포트 중앙 하단 고정 시간 네비게이션 바 (pill 모양, 외부 보더 없음). 글래스모피즘(backdrop-blur + 알파 배경 + shadow, `borderRadius: 999`) + 4개 시간 프리셋 탭(12pm/4pm/8pm/12am). 라벨 타이포는 AppShell `DefaultLogo` 와 같은 축(letterSpacing 0.2em · textTransform none · weight 대비) 을 따르되 보조 네비 위계에 맞춰 사이즈만 살짝 작은 0.72rem (로고 0.78rem 대비). 타이포 sx 는 개별 `<Tab>` 인스턴스에 직접 박아 Tabs descendant 셀렉터보다 specificity 가 높게 유지 → MUI Tab 내부 `theme.typography.button` 기본값이 무조건 덮인다 (Vite 빌드 이슈·캐시 간섭 없음). 아이콘은 lucide-react(Sun·Sunset·Moon·MoonStar) 전역 1px stroke, 라벨 컬러를 상속받아 선택/비선택 대비에 함께 반응. 계조 차이 — 활성 탭은 `text.primary` + 700 + full opacity, 비활성은 `text.secondary` + 500 + opacity 0.55(호버 시 0.85). indicator 라인·배경 fill 은 글래스 공간감 보존을 위해 계속 없음. `useTimeline()` 구독 (`components/navigation/FloatingTimelineControl.jsx`)
- CartButton: GNB 우측 카트 트리거. `useCart()` 의 `totalCount` 를 MUI Badge(common.black/흰글씨, 16px 원형)로, `toggleDrawer` 를 클릭 액션으로 바인딩. 아이템 0 일 때 배지 invisible. 아이콘은 lucide-react `ShoppingBag` 전역 1px stroke. AppShell 의 `DefaultHeaderActions` 가 상시 마운트 (`components/navigation/CartButton.jsx`)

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
- HeroSection: 랜딩 히어로 2:1 무드보드. LineGrid container 로 좌(size=8) 메인 + 우(size=4) 보조 이미지를 분할선과 함께 배치, 모바일(md 미만)은 세로 스택. `primaryImage`+`primaryNightImage` / `secondaryImage`+`secondaryNightImage` 를 주면 `TimeBlendImage` 로 낮↔밤 블렌드. 섹션 높이는 좌측 셀이 결정 — 좌측은 `TimeBlendImage` `naturalSize` 모드로 원본 비율대로 높이 자연 결정, 우측 셀은 fill 모드(`display:flex` + `flex:1`)로 stretch 된 셀 높이를 이미지가 cover 로 꽉 채워 하단 빈 공간 제거(좌우 이미지 비율 유사해 크롭 거의 없음). 좌측 상단에 `title` / `tagline` 오버레이 가능 — 둘 다 `RandomRevealText` (trigger='mount') 로 랜딩 진입 시 blur→sharp 랜덤 reveal 자동 재생(타이틀 delay 300 · stagger 80, tagline delay 1100 · stagger 40 로 순차 등장) (`components/templates/HeroSection.jsx`)
- BrandValueSection: 브랜드 가치 항목 N개를 LineGrid container 로 12-컬럼 균등 분할해 가로 나열. 각 셀은 BrandValueCard(ghost variant)로 채워 LineGrid 1px 라인만 시각적 구분선이 됨(섹션 제목 없음 — 카드만 렌더). 기본 데이터는 `content.brandValue.features`, icon 문자열은 lucide-react CircleDot/Repeat/Activity 로 자동 매핑(외부 `iconMap` override 가능). 모바일은 세로 스택 (`components/templates/BrandValueSection.jsx`)
- TopSection: 랜딩 최상단 합성 템플릿. `LineGrid` stack 모드로 HeroSection + BrandValueSection 을 세로 결합, 두 섹션 사이에 Divider 1px 자동 삽입. `hero` / `brandValue` prop 객체를 각 자식에 spread (`components/templates/TopSection.jsx`)
- BrandElevationSection: elevation 시리즈 비디오를 가로 스크롤 시퀀스로 보여주는 섹션. 텍스트 없이 비디오만 — 한 슬라이드당 정확히 100vw × 100vh, 슬라이드 간 간격 0px. HorizontalScrollContainer 안에 슬라이드마다 `<video>` 를 `autoPlay loop muted playsInline` 으로 자동 재생(스크롤 위치와 무관하게 배경 무비처럼 루프). 기본 데이터는 `content.brandElevation.slides` (3 슬라이드, set1/2/3 mp4) (`components/templates/BrandElevationSection.jsx`)
- ProductGallery: 제품 상세의 좌측 대형 이미지 영역. `TimeBlendImage` 기반 — 기본은 전역 타임라인 자동 구독, 하단 day/night 얇은 썸네일 rail 클릭 시 로컬 override 로 해당 쌍을 순간 고정(페이지 이탈 시 휘발, 전역 시간 건드리지 않음). `sharedId` 를 데이터-속성으로 전달해 랜딩 ProductCard 와 같은 키로 공간 전이 히트 포인트 제공 (`components/templates/ProductGallery.jsx`)
- ProductPurchasePanel: 제품 상세 우측 구매 패널. 메타(Code·Lead time·Shipping) → 타이틀/설명 → 옵션(OptionGroup 다중) → 수량(QuantityStepper) → Add to cart 의 세로 스택. 상태는 상위 소유, 본 컴포넌트는 값+setter 만 받아 프리젠테이션만 담당. `optionDefs` 배열 기반이라 옵션 종류가 바뀌어도 이 컴포넌트는 수정 불필요 (`components/templates/ProductPurchasePanel.jsx`)
- ProductHeroSection: 제품 상세 상단 2-컬럼 히어로. MUI Grid 로 좌 7/12 Gallery + 우 5/12 sticky PurchasePanel, md 미만 세로 스택. 상위 페이지에서 `product`/`optionDefs`/`selected`/`quantity` 등을 그대로 꽂아 조립 (`components/templates/ProductHeroSection.jsx`)
- ProductInfoSection: 제품 상세 하단 정보 영역. 탭 전환을 제거하고 Description + Specifications 를 한 화면에 순차 표시(사이에 Divider). 각 블록은 overline SubHeading + 본문/정의 리스트로 구성, Specifications 는 내부 `SPEC_DEFS`(type·mounting·form·lightPattern·lux·kelvin) 순으로 빈 값 스킵. 페이지 가장자리 여백은 부모 Container 가 담당 — 본 섹션은 순수 콘텐츠만 (`components/templates/ProductInfoSection.jsx`)
- CheckoutForm: 체크아웃 좌측 폼 영역. Contact(email/phone), Shipping(이름/주소/도시/우편/국가), Discount 3개 섹션 세로 스택. 모든 필드는 MUI `variant="standard"` + 공통 `UNDERLINE_SX` 로 언더라인 스타일(hover·focus 시 text.primary 로 진해짐). 상태/검증/서브밋은 상위 소유 — `values`/`onChange(field, value)` 프리젠테이션 전용 (`components/templates/CheckoutForm.jsx`)
- OrderSummary: 체크아웃 우측 주문 요약 패널(스티키는 상위에서 감쌈). `useCart()` 구독으로 items/totalCount 표시, 각 라인은 56px 썸네일 + 제품명 + 옵션 요약(PRODUCT_OPTIONS 역인덱싱) + Qty × n. 금액 체계는 브랜드 톤상 생략 — "Shipping: Calculated at next step" 한 줄만 (`components/templates/OrderSummary.jsx`)

## Page (페이지 단위)

- LandingPage: 랜딩 페이지 풀 합성. TopSection (Hero + BrandValue) → BrandElevationSection → ProductShowcase 를 세로 결합. 내부에서 `useTimeline()` hour → `getTimelineBlend(hour)` 로 timeValue 도출 후 ProductShowcase 에 직접 주입(기본 0 회피), Hero 의 TimeBlendImage 는 hook 자동 구독. 기본 데이터로 `content.hero`/`content.brandValue.features`/`data/products` 사용, prop 으로 override 가능. 기본 `onProductClick` 이 `useNavigate()` 로 `/product/:id` 이동을 수행하며 prop 으로 override 가능. App.jsx `/` 라우트에 마운트됨 (`components/page/LandingPage.jsx`)
- ProductDetailPage: 제품 상세 페이지. `useParams().id` 로 `data/products` 조회(미존재 시 `<Navigate to="/" replace />`). `PRODUCT_OPTIONS` 로부터 `OPTION_DEFS`(Glass/Hardware/Height) 도출, 각 그룹의 첫 옵션을 기본 선택으로 로컬 state 소유(제품 변경 시 리셋). ProductHeroSection + ProductInfoSection 조립, `onAddToCart` 는 `useCart().addItem` + `openDrawer` 호출 → 우측 CartDrawer 가 열림 (결제 강제 이동 없음). 스크롤 상단 이동/복원은 App 루트의 `useScrollRestoration()` 이 담당. App.jsx `/product/:id` 라우트에 마운트됨 (`components/page/ProductDetailPage.jsx`)
- CheckoutPage: `/checkout` 라우트에 마운트되는 격리 페이지 — `CheckoutLayout` 자식으로만 의미가 있음. 빈 장바구니 가드(`items.length === 0` → `/` 리다이렉트). 좌 7/12 `CheckoutForm` + 우 5/12 sticky `OrderSummary` 2-컬럼(md 미만 스택). 폼 값/변경 핸들러는 페이지-로컬 state, `Place order` 는 `clear()` + 홈 복귀 스텁(결제 제공자 연결 지점 TODO) (`components/page/CheckoutPage.jsx`)
