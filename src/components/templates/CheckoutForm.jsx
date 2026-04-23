import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

/**
 * 섹션 헤딩 — 폼 영역 내 구분용 소제목.
 */
function SectionHeading({ children }) {
  return (
    <Typography
      variant="overline"
      sx={ {
        display: 'block',
        mb: 2,
        color: 'text.secondary',
        letterSpacing: '0.14em',
        fontWeight: 600,
      } }
    >
      { children }
    </Typography>
  );
}

/**
 * 언더라인 스타일 MUI TextField 공통 sx.
 * 브랜드 톤에 맞춰 장식 최소화 — 1px 하단 보더, 포커스 시 text.primary 로 진해진다.
 */
const UNDERLINE_SX = {
  '& .MuiInput-underline:before': {
    borderBottomColor: 'divider',
  },
  '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
    borderBottomColor: 'text.primary',
  },
  '& .MuiInput-underline:after': {
    borderBottomColor: 'text.primary',
  },
  '& .MuiInputLabel-root': {
    color: 'text.secondary',
    letterSpacing: '0.04em',
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: 'text.primary',
  },
  '& .MuiInput-input': {
    py: 1,
    fontSize: '0.95rem',
  },
};

/**
 * CheckoutForm 컴포넌트
 *
 * 체크아웃 좌측 폼 영역. Contact / Shipping / Discount 3 개 섹션을 세로로
 * 나열하며, 각 필드는 MUI `variant="standard"` 로 **언더라인 스타일**을
 * 유지해 브랜드의 절제된 톤을 이어간다 (UX 문서 시나리오 3).
 *
 * 동작 방식:
 * 1. 본 컴포넌트는 프리젠테이션만 담당 — 상태/검증/서브밋은 상위에서 소유.
 * 2. 상위에서 `values`/`onChange(field, value)` 패턴으로 바인딩한다.
 * 3. 서브밋 자체는 상위 페이지의 "Place order" 버튼이 담당하므로 본 폼은
 *    `<form>` 시멘틱 없이 순수 필드 배치만 제공한다.
 *
 * Props:
 * @param {object} values - 필드 값 맵 { email, firstName, lastName, phone, address1, address2, city, postalCode, country, discount } [Required]
 * @param {function} onChange - 필드 변경 핸들러 (field: string, value: string) => void [Required]
 * @param {object} sx - 외곽 Box 추가 스타일 [Optional]
 *
 * Example usage:
 * <CheckoutForm values={ values } onChange={ handleChange } />
 */
export function CheckoutForm({ values = {}, onChange, sx }) {
  const bind = (field) => ({
    value: values[field] ?? '',
    onChange: (e) => onChange?.(field, e.target.value),
    variant: 'standard',
    fullWidth: true,
    sx: UNDERLINE_SX,
  });

  return (
    <Box sx={ { width: '100%', ...sx } }>
      <Box sx={ { mb: 6 } }>
        <SectionHeading>Contact</SectionHeading>
        <Stack spacing={ 3 }>
          <TextField { ...bind('email') } label="Email" type="email" autoComplete="email" />
          <TextField { ...bind('phone') } label="Phone" type="tel" autoComplete="tel" />
        </Stack>
      </Box>

      <Box sx={ { mb: 6 } }>
        <SectionHeading>Shipping</SectionHeading>
        <Stack spacing={ 3 }>
          <Box sx={ { display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 } }>
            <TextField { ...bind('firstName') } label="First name" autoComplete="given-name" />
            <TextField { ...bind('lastName') } label="Last name" autoComplete="family-name" />
          </Box>
          <TextField { ...bind('address1') } label="Address" autoComplete="address-line1" />
          <TextField { ...bind('address2') } label="Apartment, suite, etc. (optional)" autoComplete="address-line2" />
          <Box sx={ { display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr 1fr' }, gap: 3 } }>
            <TextField { ...bind('city') } label="City" autoComplete="address-level2" />
            <TextField { ...bind('postalCode') } label="Postal code" autoComplete="postal-code" />
            <TextField { ...bind('country') } label="Country" autoComplete="country-name" />
          </Box>
        </Stack>
      </Box>

      <Box>
        <SectionHeading>Discount</SectionHeading>
        <TextField { ...bind('discount') } label="Discount code (optional)" />
      </Box>
    </Box>
  );
}

export default CheckoutForm;
