interface LoaderProps {
  size?: number
  className?: string
}

export default function Loader({ size = 48, className = '' }: LoaderProps) {
  const w = Math.round(size * (64 / 48))
  const h = size

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg height={h} width={w} viewBox="0 0 64 48">
        <defs>
          <style>{`
            .loader-back {
              fill: none;
              stroke: #e2e8f0;
              stroke-width: 3;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
            .loader-front {
              fill: none;
              stroke: #0d9488;
              stroke-width: 3;
              stroke-linecap: round;
              stroke-linejoin: round;
              stroke-dasharray: 48, 144;
              stroke-dashoffset: 192;
              animation: loader_dash 1.4s linear infinite;
            }
            @keyframes loader_dash {
              72.5% { opacity: 0; }
              to    { stroke-dashoffset: 0; }
            }
          `}</style>
        </defs>
        <polyline className="loader-back"  points="0.157 23.954, 14 23.954, 21.843 48, 43 0, 50 24, 64 24" />
        <polyline className="loader-front" points="0.157 23.954, 14 23.954, 21.843 48, 43 0, 50 24, 64 24" />
      </svg>
    </div>
  )
}
