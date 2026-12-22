import { useId, type ChangeEvent } from 'react'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'
import FormLabel from '@mui/material/FormLabel'
import OutlinedInput, { type OutlinedInputProps } from '@mui/material/OutlinedInput'

interface TextFieldProps {
  label: string
  hint?: string
  error?: string
  name: string
  value: string
  type: 'text' | 'email' | 'password' | 'tel' | 'datetime-local'
  autoComplete: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

export default function TextField({ label, hint, error, onChange, ...inputProps }: TextFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined

  return (
    <FormControl error={Boolean(error)} sx={{ gap: '6px' }}>
      <FormLabel htmlFor={id}>{label}</FormLabel>
      {hint && (
        // The hint keeps its normal style when the field has an error.
        <FormHelperText id={hintId} error={false}>
          {hint}
        </FormHelperText>
      )}
      <OutlinedInput
        {...inputProps}
        id={id}
        required
        notched={false}
        onChange={onChange as OutlinedInputProps['onChange']}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
      />
      {error && <FormHelperText id={errorId}>{error}</FormHelperText>}
    </FormControl>
  )
}
