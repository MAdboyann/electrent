export default function GlassCard({ children, className = '', hover = false, style = {} }) {
  return (
    <div
      className={`glass rounded-card ${hover ? 'glass-hover cursor-pointer' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}
