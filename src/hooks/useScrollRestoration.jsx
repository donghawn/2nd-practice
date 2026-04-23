import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** sessionStorage 키 prefix — 스키마 변경 시 v2 등으로 승격 */
const SESSION_KEY_PREFIX = 'lumenstate.scroll.v1:';

/** 저장 스로틀 간격 (ms) — 스크롤 중 과도한 저장 방지 */
const SAVE_THROTTLE_MS = 120;

/**
 * 경로(pathname) 단위 세션 키. 같은 경로로 돌아오면 동일 키로 복원된다.
 * location.key 대신 pathname 을 쓰는 이유: 같은 URL 을 두 번 방문해도 같은
 * 위치로 돌아오게 하여 사용자의 "내가 놓고 간 곳" 기대선과 일치시킨다.
 */
function sessionKey(pathname) {
  return `${SESSION_KEY_PREFIX}${pathname}`;
}

function readSaved(pathname) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(sessionKey(pathname));
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeSaved(pathname, y) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(sessionKey(pathname), String(y));
  } catch {
    // 저장 실패 무시 — 복원이 안 될 뿐 세션은 계속 동작
  }
}

/**
 * useScrollRestoration
 *
 * React Router v7 위에서 동작하는 세션 단위 스크롤 복원 훅.
 * UX 문서의 데이터 모델 "스크롤 = 세션 영속" 을 sessionStorage 로 구현한다.
 *
 * 동작 방식:
 * 1. 경로가 바뀔 때마다 이전 경로의 `window.scrollY` 를 sessionStorage 에 저장.
 * 2. 새 경로 진입 시 `useNavigationType()` 값을 읽어:
 *    - `POP` (뒤로/앞으로 가기): 저장값이 있으면 그 위치로 복원, 없으면 0.
 *    - `PUSH` / `REPLACE` (신규 이동): 무조건 상단 0 으로 이동.
 * 3. 같은 경로에서 스크롤할 때마다 스로틀링된 주기로 저장 (탭 전환/새로고침 대비).
 * 4. `<BrowserRouter>` 자식 어디서든 한 번만 호출되어야 한다 — 여러 번 호출하면
 *    저장/복원이 충돌한다. App 루트에 배치 권장.
 *
 * Example usage:
 * function App() {
 *   useScrollRestoration();
 *   return <Routes>...</Routes>;
 * }
 */
export function useScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();

  /** 직전 경로 — 경로 변경 시 "이전 경로에 대해 scrollY 를 저장" 하는 데 사용 */
  const prevPathRef = useRef(location.pathname);

  /** 경로 변경 시점: 직전 경로의 현재 scrollY 를 저장하고, 새 경로로 이동/복원 */
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prevPath = prevPathRef.current;
    if (prevPath && prevPath !== location.pathname) {
      writeSaved(prevPath, window.scrollY);
    }
    prevPathRef.current = location.pathname;

    if (navigationType === 'POP') {
      const saved = readSaved(location.pathname);
      if (saved != null) {
        /**
         * 레이아웃 계산/이미지 로딩 타이밍 고려 — 레이아웃이 확정된 직후
         * 복원해야 스크롤 하단 영역까지 안정적으로 이동된다.
         * 이중 rAF 로 한 프레임 더 기다린다.
         */
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: saved, left: 0, behavior: 'instant' });
          });
        });
        return;
      }
    }

    /** 신규 이동(PUSH/REPLACE) 또는 저장값 없음 — 상단으로 */
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, navigationType]);

  /** 같은 경로 내 스크롤 — 스로틀링된 주기로 저장 (새로고침/탭 전환 대비) */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let last = 0;
    let pendingTimer = null;

    const save = () => {
      writeSaved(location.pathname, window.scrollY);
    };

    const onScroll = () => {
      const now = Date.now();
      if (now - last >= SAVE_THROTTLE_MS) {
        last = now;
        save();
      } else if (pendingTimer == null) {
        pendingTimer = window.setTimeout(() => {
          pendingTimer = null;
          last = Date.now();
          save();
        }, SAVE_THROTTLE_MS);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (pendingTimer != null) window.clearTimeout(pendingTimer);
      /** 언마운트/라우트 변경 직전 마지막 위치 저장 */
      save();
    };
  }, [location.pathname]);
}

export default useScrollRestoration;
