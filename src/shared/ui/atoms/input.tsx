import TextField from '@mui/material/TextField'

type InputProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function Input({ value, onChange, placeholder }: InputProps) {
  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      size="small"
      variant="outlined"
      fullWidth
    />
  )
}