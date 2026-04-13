type BadgeProps = {
  text: string
  variant?: 'success' | 'warning'
}

export function Badge({ text, variant = 'warning' }: BadgeProps) {
  const styles = {
    success: {
      background: 'green',
      color: 'white',
    },
    warning: {
      background: 'orange',
      color: 'black',
    },
  }

  return (
    <span
      style={{
        padding: '4px 8px',
        borderRadius: '8px',
        fontSize: '12px',
        ...styles[variant],
      }}
    >
      {text}
    </span>
  )
}