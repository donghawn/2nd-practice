import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import { ProductCard } from '../card/ProductCard';
import { getFilterMotionProps, useFilterTransition } from './useFilterTransition';

/**
 * ProductGrid 컴포넌트
 *
 * 제품 리스트를 반응형 그리드로 나열하는 쇼케이스 컨테이너.
 * 각 아이템은 ProductCard로 렌더되며, 상위가 내려준 `timeValue`를 모든 카드가 공유해
 * 낮/밤 블렌드가 그리드 전체에서 동시에 일어난다 (Continuity).
 *
 * 동작 방식:
 * 1. `columns` 객체의 브레이크포인트별 컬럼 수로부터 12분할 size를 계산한다
 *    (예: lg 5개 컬럼 → size.lg = 2.4). MUI Grid는 분수 size를 허용한다.
 * 2. `timeValue`는 그대로 각 ProductCard로 전달되어 전역 타임라인 흐름을 공유한다.
 * 3. `onProductClick`을 주면 각 카드에 클릭 핸들러를 바인딩한다
 *    (상위에서 Shared Element 전환 트리거에 사용).
 *
 * Props:
 * @param {Array} products - 제품 배열. 각 아이템은 { id, title, images, type, lux, kelvin } [Required]
 * @param {number} timeValue - 0(낮)~1(밤) 직접 지정. 생략 시 ProductCard 가 전역 타임라인 자동 구독 [Optional]
 * @param {object} columns - 브레이크포인트별 컬럼 수 [Optional, 기본값: { xs: 2, sm: 3, md: 4, lg: 5, xl: 5 }]
 * @param {number|object} spacing - MUI Grid spacing [Optional, 기본값: 3]
 * @param {function} onProductClick - 제품 클릭 핸들러 (product 객체 인자로 전달) [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductGrid
 *   products={products}
 *   timeValue={globalTime}
 *   onProductClick={(product) => navigate(`/product/${product.id}`)}
 * />
 */
export function ProductGrid({
  products,
  timeValue,
  columns = { xs: 2, sm: 3, md: 4, lg: 5, xl: 5 },
  spacing = 3,
  onProductClick,
  sx,
}) {
  /**
   * 컬럼 수 → 12분할 size 변환.
   * 정의되지 않은 브레이크포인트는 생략하여 MUI가 직전 브레이크포인트를 상속하게 둔다.
   */
  const size = Object.entries(columns).reduce((acc, [bp, col]) => {
    if (col > 0) acc[bp] = 12 / col;
    return acc;
  }, {});

  const { renderList, phase, statusMap, deltas, registerItemEl } = useFilterTransition(products);
  const isAnimating = phase !== 'idle';

  return (
    <Box sx={sx}>
      <Grid container spacing={spacing}>
        {renderList.map((product) => {
          const status = statusMap.get(product.id) ?? 'persist';
          const delta = deltas.get(product.id);
          const motionProps = getFilterMotionProps(phase, status, delta);
          return (
            <Grid key={product.id} size={size}>
              <motion.div
                ref={(el) => registerItemEl(product.id, el)}
                style={{
                  willChange: isAnimating ? 'opacity, filter, transform' : 'auto',
                }}
                {...motionProps}
              >
                <ProductCard
                  id={product.id}
                  title={product.title}
                  images={product.images}
                  type={product.type}
                  lux={product.lux}
                  kelvin={product.kelvin}
                  timeValue={timeValue}
                  onClick={onProductClick ? () => onProductClick(product) : undefined}
                />
              </motion.div>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

export default ProductGrid;
