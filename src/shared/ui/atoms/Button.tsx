import MuiButton from '@mui/material/Button'

type ButtonProps = {
  label: string
  onClick?: () => void
  variant?: 'primary' | 'danger'
}

export function Button({
  label,
  onClick,
  variant = 'primary',
}: ButtonProps) {
  const muiVariant = variant === 'danger' ? 'contained' : 'contained'
  const color = variant === 'danger' ? 'error' : 'primary'

  return (
    <MuiButton
      variant={muiVariant}
      color={color}
      onClick={onClick}
    >
      {label}
    </MuiButton>
  )
}