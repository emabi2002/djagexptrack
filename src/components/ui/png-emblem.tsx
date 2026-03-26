interface PNGEmblemProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function PNGEmblem({ className = '', size = 'md' }: PNGEmblemProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
  }

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Bird of Paradise silhouette representing PNG */}
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="50%" stopColor="#FCD116" />
            <stop offset="100%" stopColor="#E5B800" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle cx="50" cy="50" r="48" fill="url(#goldGradient)" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="#CE1126" strokeWidth="2" />

        {/* Bird of Paradise stylized */}
        <g fill="#CE1126">
          {/* Tail feathers */}
          <path d="M30 65 Q50 45 70 65 Q50 55 30 65" />
          <path d="M25 60 Q50 35 75 60 Q50 50 25 60" />
          <path d="M20 55 Q50 25 80 55 Q50 45 20 55" />

          {/* Body */}
          <ellipse cx="50" cy="58" rx="15" ry="10" />

          {/* Head */}
          <circle cx="50" cy="42" r="8" />

          {/* Beak */}
          <path d="M50 42 L60 38 L50 40 Z" />

          {/* Crown feathers */}
          <path d="M45 35 L42 25 L48 32 Z" />
          <path d="M50 34 L50 22 L52 32 Z" />
          <path d="M55 35 L58 25 L52 32 Z" />
        </g>

        {/* Eye */}
        <circle cx="48" cy="40" r="2" fill="#000" />

        {/* Decorative border */}
        <circle cx="50" cy="50" r="44" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="4,2" />
      </svg>
    </div>
  )
}
