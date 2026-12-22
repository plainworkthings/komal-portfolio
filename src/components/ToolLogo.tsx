import { asset } from '../lib'

const logos = {
  figma: asset('images/logos/figma.svg'),
  photoshop: asset('images/logos/photoshop.svg'),
  illustrator: asset('images/logos/illustrator.svg'),
  jitter: asset('images/logos/jitter.svg'),
  coreldraw: asset('images/logos/coreldraw.svg'),
  canva: asset('images/logos/canva.svg'),
} as const

export type ToolLogoId = keyof typeof logos

export function ToolLogo({
  id,
  name,
  className = 'h-8 w-8',
}: {
  id: ToolLogoId
  name: string
  className?: string
}) {
  return <img src={logos[id]} alt={`${name} logo`} className={`object-contain ${className}`} />
}
