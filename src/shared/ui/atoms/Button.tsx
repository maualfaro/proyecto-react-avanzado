type ButtonProps = {
  label: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
}

export function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  const styles = {
    primary: {
      background: 'blue',
      color: 'white',
    },
    secondary: {
      background: 'gray',
      color: 'white',
    },
  }

  return (
    <button onClick={onClick} style={styles[variant]}>
      {label}
    </button>
  )
}