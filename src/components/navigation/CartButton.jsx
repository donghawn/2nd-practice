import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../app/CartProvider';

/**
 * CartButton 컴포넌트
 *
 * 헤더 우측에 상시 노출되는 장바구니 트리거. `useCart()` 의 `totalCount` 를
 * 숫자 배지로, `toggleDrawer` 를 클릭 액션으로 바인딩한다. 배지는 카운트가
 * 0 일 때 자동으로 숨겨진다(`invisible`).
 *
 * 아이콘은 lucide-react `ShoppingBag` — 전역 LucideProvider 의 1px stroke 를
 * 그대로 상속한다.
 *
 * Props:
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <CartButton />
 */
export function CartButton({ sx }) {
  const { totalCount, toggleDrawer } = useCart();
  const isEmpty = totalCount === 0;

  return (
    <IconButton
      onClick={ toggleDrawer }
      aria-label={ `Open cart${ isEmpty ? '' : `, ${totalCount} items` }` }
      sx={ {
        color: 'text.primary',
        width: 40,
        height: 40,
        ...sx,
      } }
    >
      <Badge
        badgeContent={ totalCount }
        invisible={ isEmpty }
        overlap="circular"
        sx={ {
          '& .MuiBadge-badge': {
            minWidth: 16,
            height: 16,
            fontSize: '0.65rem',
            fontWeight: 600,
            padding: '0 4px',
            backgroundColor: 'common.black',
            color: 'common.white',
          },
        } }
      >
        <ShoppingBag size={ 20 } />
      </Badge>
    </IconButton>
  );
}

export default CartButton;
