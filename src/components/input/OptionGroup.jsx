import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

/**
 * OptionGroup 컴포넌트
 *
 * 라벨 + 단일 선택 옵션 그룹. 제품 상세의 Glass / Hardware / Height 선택에
 * 사용된다. 각 옵션은 **보더가 상시 노출되는 완전 라운드 Chip** 으로 렌더된다
 * (pill 형태 — borderRadius 999). 선택 상태는 **보더와 글씨 모두 `text.primary`
 * 로** (타임라인 테마 자동 반전 — 라이트 모드에선 검정, 다크 모드에선 흰색이
 * 되어 어떤 배경에서도 선이 또렷하게 드러남), 비선택은 `divider` 보더 +
 * `text.secondary` 톤. 배경 채움 없이 보더만으로 상태를 표현해 편집-지면 톤을 유지.
 *
 * 동작 방식:
 * 1. `options` 배열을 가로로 나열, 넘치면 wrap.
 * 2. 클릭 시 `onChange(value)` 호출. 라디오 시멘틱을 유지 (role="radiogroup").
 * 3. 두 상태 모두 `outlined` — 선택은 보더/텍스트 강조로만 구분.
 *
 * Props:
 * @param {string} label - 그룹 상단 라벨 (예: 'Glass') [Optional]
 * @param {string} name - radiogroup 의 aria-label 로도 사용됨 [Optional]
 * @param {Array} options - [{ value, label }] 형태의 옵션 목록 [Required]
 * @param {string} value - 현재 선택된 옵션의 value [Required]
 * @param {function} onChange - 선택 변경 핸들러 (value) => void [Required]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <OptionGroup
 *   label="Glass"
 *   options={ PRODUCT_OPTIONS.glassFinish }
 *   value={ glass }
 *   onChange={ setGlass }
 * />
 */
export function OptionGroup({
  label,
  name,
  options = [],
  value,
  onChange,
  sx,
}) {
  return (
    <Box sx={ { ...sx } }>
      { label && (
        <Typography
          variant="overline"
          sx={ {
            display: 'block',
            mb: 1,
            color: 'text.secondary',
            letterSpacing: '0.12em',
          } }
        >
          { label }
        </Typography>
      ) }
      <Box
        role="radiogroup"
        aria-label={ name ?? label }
        sx={ {
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
        } }
      >
        { options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <Chip
              key={ opt.value }
              role="radio"
              aria-checked={ isSelected }
              label={ opt.label }
              clickable
              onClick={ () => onChange?.(opt.value) }
              variant="outlined"
              sx={ {
                height: 32,
                borderRadius: '999px',
                border: '1px solid',
                borderColor: isSelected ? 'text.primary' : 'divider',
                backgroundColor: 'transparent',
                transition: 'border-color 200ms ease',
                '& .MuiChip-label': {
                  px: 1.5,
                  fontSize: '0.8125rem',
                  letterSpacing: '0.02em',
                  fontWeight: isSelected ? 600 : 500,
                  color: isSelected ? 'text.primary' : 'text.secondary',
                  transition: 'color 200ms ease',
                },
                '&:hover': {
                  backgroundColor: 'transparent',
                  borderColor: 'text.primary',
                },
                '&:hover .MuiChip-label': {
                  color: 'text.primary',
                },
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'text.primary',
                  outlineOffset: 2,
                },
              } }
            />
          );
        }) }
      </Box>
    </Box>
  );
}

export default OptionGroup;
