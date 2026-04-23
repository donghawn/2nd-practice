import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

/** localStorage 저장 키 — 스키마 변경 시 v2 등으로 승격 */
const STORAGE_KEY = 'lumenstate.cart.v1';

/**
 * 같은 제품이라도 옵션 조합이 다르면 장바구니에서 독립 라인으로 취급하기 위한
 * 라인 아이디 생성기. 옵션 객체의 키를 정렬해 직렬화 → 같은 조합은 같은 키가
 * 나오도록 보장.
 */
function buildLineId(productId, options = {}) {
  const parts = Object.keys(options)
    .sort()
    .map((k) => `${k}:${options[k] ?? ''}`)
    .join('|');
  return `${productId}::${parts}`;
}

/**
 * localStorage 에서 초기 items 를 복원. 파싱 실패/브라우저 미지원 시 빈 배열.
 */
function readInitialItems() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * CartProvider
 *
 * 장바구니 상태 전역 Provider. UX 문서 데이터 모델의 "장바구니 = 브라우저
 * 영속" 을 localStorage 로 구현하고, "조용한 장바구니 패널" 의 열림 상태도
 * 같이 소유한다.
 *
 * 동작 방식:
 * 1. 초기 items 는 localStorage 에서 읽는다. 읽기 실패 시 빈 배열.
 * 2. items 가 바뀔 때마다 localStorage 로 동기화 (브라우저 단위 영속).
 * 3. `isDrawerOpen` 은 세션 내 UI 상태이므로 영속하지 않는다.
 * 4. `addItem` 은 같은 productId + 같은 옵션 조합이면 수량만 누적한다.
 *
 * Props:
 * @param {React.ReactNode} children - Provider 하위 트리 [Required]
 *
 * Example usage:
 * <CartProvider>
 *   <App />
 * </CartProvider>
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialItems);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  /** items 변경 → localStorage 동기화 (외부 시스템 동기화이므로 effect 로 처리) */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // 저장 실패 (쿼터 초과 등) 는 무시 — 세션 내에서는 정상 동작
    }
  }, [items]);

  const addItem = useCallback((input) => {
    const {
      productId,
      title,
      image,
      options = {},
      quantity = 1,
    } = input ?? {};
    if (productId == null) return;

    const lineId = buildLineId(productId, options);

    setItems((prev) => {
      const idx = prev.findIndex((it) => it.lineId === lineId);
      if (idx >= 0) {
        const next = prev.slice();
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [
        ...prev,
        { lineId, productId, title, image, options, quantity },
      ];
    });
  }, []);

  const removeItem = useCallback((lineId) => {
    setItems((prev) => prev.filter((it) => it.lineId !== lineId));
  }, []);

  const setQuantity = useCallback((lineId, quantity) => {
    const clamped = Math.max(1, Math.min(99, Number(quantity) || 1));
    setItems((prev) => prev.map((it) => (
      it.lineId === lineId ? { ...it, quantity: clamped } : it
    )));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((v) => !v), []);

  const totalCount = useMemo(
    () => items.reduce((sum, it) => sum + (it.quantity ?? 0), 0),
    [items],
  );

  const value = useMemo(() => ({
    items,
    totalCount,
    isDrawerOpen,
    addItem,
    removeItem,
    setQuantity,
    clear,
    openDrawer,
    closeDrawer,
    toggleDrawer,
  }), [items, totalCount, isDrawerOpen, addItem, removeItem, setQuantity, clear, openDrawer, closeDrawer, toggleDrawer]);

  return (
    <CartContext.Provider value={ value }>
      { children }
    </CartContext.Provider>
  );
}

/**
 * useCart
 *
 * 장바구니 상태/액션 접근 훅. CartProvider 밖에서 호출 시 예외.
 *
 * @returns {{
 *   items: Array,
 *   totalCount: number,
 *   isDrawerOpen: boolean,
 *   addItem: (input: { productId, title, image, options, quantity }) => void,
 *   removeItem: (lineId: string) => void,
 *   setQuantity: (lineId: string, quantity: number) => void,
 *   clear: () => void,
 *   openDrawer: () => void,
 *   closeDrawer: () => void,
 *   toggleDrawer: () => void,
 * }}
 */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}

export default CartProvider;
