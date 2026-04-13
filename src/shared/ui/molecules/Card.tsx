type CardProps = {
  title: string
  children: React.ReactNode
}

export function Card({ title, children }: CardProps) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px' }}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  )
}