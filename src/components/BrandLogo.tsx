type BrandLogoProps = {
  className?: string
  title?: string
}

export function BrandLogo({ className = 'h-11 w-11', title = 'Komal Raghorte' }: BrandLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="256" height="256" rx="56" fill="#18181B" />
      <g fill="#F4F4F5" transform="translate(11 17) scale(0.86)">
        <path d="M116 50 H140 V206 H116 Z" />
        <path d="M50 50 V84 L118 152 V118 Z" />
        <path d="M118 104 V138 L50 206 V172 Z" />
        <path
          fillRule="evenodd"
          d="M137 50 H168 A46 46 0 0 1 168 142 H137 Z M140 72 H165 A24 24 0 0 1 165 120 H140 Z"
        />
        <path d="M154 142 H178 L215 206 H191 Z" />
      </g>
    </svg>
  )
}
