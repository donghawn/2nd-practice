import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export const FILTER_TRANSITION = {
  /**
   * 체감상 "눌렀을 때 바로 반응" 수준으로 단축 (총 ~0.8s).
   *   exit 300ms → move 450ms → enter 200ms (overlap 120ms)
   *   = 830ms 안에 세 단계가 끝난다.
   */
  durations: { exit: 300, move: 450, enter: 200 },
  /** 다음 스테이지가 이전 스테이지 완료 전에 얼마만큼 앞당겨 시작되는지(ms) */
  overlap: { moveToEnter: 120 },
  blur: 8,
  ease: [0.32, 0.72, 0, 1],
  moveEase: [0.22, 1, 0.36, 1],
};

/**
 * useFilterTransition
 *
 * 그리드의 필터 결과 변화를 3단계로 오케스트레이션하는 훅.
 *   A. exiting(250ms) — 빠지는 아이템 opacity/blur fade-out
 *   B. moving(400ms)  — 남는 아이템의 FLIP 이동(가로 200ms → 세로 200ms)
 *   C. entering(250ms) — 새로 등장하는 아이템 opacity/blur fade-in
 *
 * @param {Array} products - 상위에서 내려준 필터 결과 리스트(각 항목은 id 필드 필수)
 * @returns {{
 *   renderList: Array,
 *   phase: 'idle'|'exiting'|'moving'|'entering',
 *   statusMap: Map<any,'persist'|'exiting'|'entering'>,
 *   deltas: Map<any,{dx:number,dy:number}>,
 *   registerItemEl: (id:any, el:HTMLElement|null) => void,
 * }}
 */
export function useFilterTransition(products) {
  const [phase, setPhase] = useState('idle');
  const [renderList, setRenderList] = useState(products);
  const [statusMap, setStatusMap] = useState(() => new Map());
  const [deltas, setDeltas] = useState(() => new Map());

  const prevProductsRef = useRef(products);
  const pendingNextRef = useRef(null);
  const positionsRef = useRef(new Map());
  const itemElsRef = useRef(new Map());
  const timerRef = useRef(null);

  const registerItemEl = (id, el) => {
    if (el) itemElsRef.current.set(id, el);
    else itemElsRef.current.delete(id);
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useLayoutEffect(() => {
    if (prevProductsRef.current === products) return;

    const prev = prevProductsRef.current;
    const prevIds = new Set(prev.map((p) => p.id));
    const nextIds = new Set(products.map((p) => p.id));
    const exitingIds = prev.filter((p) => !nextIds.has(p.id)).map((p) => p.id);
    const enteringIds = products.filter((p) => !prevIds.has(p.id)).map((p) => p.id);

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || (exitingIds.length === 0 && enteringIds.length === 0)) {
      clearTimer();
      setRenderList(products);
      setStatusMap(new Map());
      setDeltas(new Map());
      setPhase('idle');
      prevProductsRef.current = products;
      return;
    }

    /** 전환 중 재필터 발생 시 현재 픽셀 위치를 새 FLIP 기준으로 삼는다 */
    const currentPositions = new Map();
    itemElsRef.current.forEach((el, id) => {
      const rect = el.getBoundingClientRect();
      currentPositions.set(id, { x: rect.left, y: rect.top });
    });
    positionsRef.current = currentPositions;
    pendingNextRef.current = products;

    const nextStatus = new Map();
    prev.forEach((p) => {
      nextStatus.set(p.id, nextIds.has(p.id) ? 'persist' : 'exiting');
    });

    clearTimer();
    setDeltas(new Map());
    setStatusMap(nextStatus);
    setRenderList(prev);
    setPhase('exiting');

    prevProductsRef.current = products;
  }, [products]);

  /** A → B: exit 완료 후 next 리스트로 교체 + entering 마킹 */
  useEffect(() => {
    if (phase !== 'exiting') return;
    clearTimer();
    timerRef.current = setTimeout(() => {
      const next = pendingNextRef.current;
      if (!next) return;
      const beforeIds = new Set(renderList.map((p) => p.id));
      const enterStatus = new Map();
      next.forEach((p) => {
        enterStatus.set(p.id, beforeIds.has(p.id) ? 'persist' : 'entering');
      });
      setStatusMap(enterStatus);
      setRenderList(next);
      setPhase('moving');
    }, FILTER_TRANSITION.durations.exit);
    return clearTimer;
  }, [phase, renderList]);

  /** B 진입 직후 새 레이아웃의 위치를 측정해 persist 아이템의 delta 계산 */
  useLayoutEffect(() => {
    if (phase !== 'moving') return;
    const d = new Map();
    itemElsRef.current.forEach((el, id) => {
      if (statusMap.get(id) !== 'persist') return;
      const oldPos = positionsRef.current.get(id);
      if (!oldPos) return;
      const rect = el.getBoundingClientRect();
      const dx = oldPos.x - rect.left;
      const dy = oldPos.y - rect.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) d.set(id, { dx, dy });
    });
    setDeltas(d);
  }, [phase, statusMap]);

  /** B → C (overlap.moveToEnter만큼 앞당겨 Enter 시작 — 남는 카드 이동은 계속 굴러간다) */
  useEffect(() => {
    if (phase !== 'moving') return;
    clearTimer();
    const wait = Math.max(
      0,
      FILTER_TRANSITION.durations.move - FILTER_TRANSITION.overlap.moveToEnter,
    );
    timerRef.current = setTimeout(() => {
      setPhase('entering');
    }, wait);
    return clearTimer;
  }, [phase]);

  /** C → idle */
  useEffect(() => {
    if (phase !== 'entering') return;
    clearTimer();
    timerRef.current = setTimeout(() => {
      setPhase('idle');
      setDeltas(new Map());
      setStatusMap(new Map());
    }, FILTER_TRANSITION.durations.enter);
    return clearTimer;
  }, [phase]);

  useEffect(() => () => clearTimer(), []);

  return { renderList, phase, statusMap, deltas, registerItemEl };
}

/**
 * 단계·상태·delta로부터 framer-motion에 넘길 animate/transition/initial 생성.
 * @param {string} phase
 * @param {'persist'|'exiting'|'entering'} status
 * @param {{dx:number,dy:number}|undefined} delta
 */
export function getFilterMotionProps(phase, status, delta) {
  const { durations, blur, ease, moveEase } = FILTER_TRANSITION;
  const blurPx = `blur(${blur}px)`;
  const clear = 'blur(0px)';

  if (status === 'exiting') {
    if (phase === 'exiting') {
      return {
        animate: { opacity: 0, filter: blurPx },
        transition: { duration: durations.exit / 1000, ease },
      };
    }
    return { animate: { opacity: 0, filter: blurPx }, transition: { duration: 0 } };
  }

  if (status === 'entering') {
    if (phase === 'moving') {
      return {
        initial: { opacity: 0, filter: blurPx },
        animate: { opacity: 0, filter: blurPx },
        transition: { duration: 0 },
      };
    }
    if (phase === 'entering') {
      return {
        animate: { opacity: 1, filter: clear },
        transition: { duration: durations.enter / 1000, ease },
      };
    }
    return {
      initial: { opacity: 0, filter: blurPx },
      animate: { opacity: 1, filter: clear },
      transition: { duration: 0 },
    };
  }

  // persist — moving 단계에서 설정한 키프레임을 entering 단계에서도 그대로 유지.
  // 동일 animate prop이라 framer-motion이 재시작 없이 남은 구간을 이어서 재생한다.
  if ((phase === 'moving' || phase === 'entering') && delta) {
    const { dx, dy } = delta;
    return {
      animate: { x: [dx, 0, 0], y: [dy, dy, 0] },
      transition: { duration: durations.move / 1000, times: [0, 0.5, 1], ease: moveEase },
    };
  }
  return {
    animate: { opacity: 1, x: 0, y: 0, filter: clear },
    transition: { duration: 0 },
  };
}
