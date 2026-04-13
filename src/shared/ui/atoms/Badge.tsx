import Chip from '@mui/material/Chip'

type BadgeProps = {
  text: string
  variant?: 'success' | 'warning'
}

export function Badge({ text, variant = 'warning' }: BadgeProps) {
  const color = variant === 'success' ? 'success' : 'warning'

  return <Chip label={text} color={color} />
}