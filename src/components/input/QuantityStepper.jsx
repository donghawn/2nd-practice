import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Minus, Plus } from 'lucide-react';

/**
 * QuantityStepper 컴포넌트
 *
 * `-` / 수량 / `+` 형태의 최소 스테퍼. 제품 상세 "담기" 액션 영역에서 쓰인다.
 * 값 범위는 `min`/`max` 로 clamp 되며, 경계에서 해당 버튼을 자동 비활성화한다.
 * 아이콘은 전역 lucide 1px stroke 를 그대로 사용해 브랜드 톤을 유지한다.
 *
 * Props:
 * @param {number} value - 현재 수량 [Required]
 * @param {function} onChange - 수량 변경 핸들러 (next:number) => void [Required]
 * @param {number} min - 최소 수량 [Optional, 기본값: 1]
 * @param {number} max - 최대 수량 [Optional, 기본값: 99]
 * @param {string} ariaLabel - 그룹 aria-label [Optional, 기본값: 'Quantity']
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <QuantityStepper value={ qty } onChange={ setQty } />
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  ariaLabel = 'Quantity',
  sx,
}) {
  const clamp = (n) => Math.min(max, Math.max(min, n));
  const handleDec = () => onChange?.(clamp(value - 1));
  const handleInc = () => onChange?.(clamp(value + 1));

  const isMinReached = value <= min;
  const isMaxReached = value >= max;

  return (
    <Box
      role="group"
      aria-label={ ariaLabel }
      sx={ {
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 0,
        ...sx,
      } }
    >
      <IconButton
        onClick={ handleDec }
        disabled={ isMinReached }
        aria-label="decrease quantity"
        size="small"
        sx={ {
          borderRadius: 0,
          width: 40,
          height: 40,
          color: 'text.primary',
        } }
      >
        <Minus size={ 16 } />
      </IconButton>
      <Typography
        component="span"
        aria-live="polite"
        sx={ {
          minWidth: 40,
          textAlign: 'center',
          fontSize: '0.9rem',
          fontVariantNumeric: 'tabular-nums',
          fontWeight: 600,
          color: 'text.primary',
        } }
      >
        { value }
      </Typography>
      <IconButton
        onClick={ handleInc }
        disabled={ isMaxReached }
        aria-label="increase quantity"
        size="small"
        sx={ {
          borderRadius: 0,
          width: 40,
          height: 40,
          color: 'text.primary',
        } }
      >
        <Plus size={ 16 } />
      </IconButton>
    </Box>
  );
}

export default QuantityStepper;
