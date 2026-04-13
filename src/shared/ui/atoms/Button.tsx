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
  const styles = {
    primary: {
      background: 'blue',
      color: 'white',
    },
    danger: {
      background: 'red',
      color: 'white',
    },
  }

  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 10px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        ...styles[variant],
      }}
    >
      {label}
    </button>
  )
}