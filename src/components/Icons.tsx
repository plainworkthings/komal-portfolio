import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & {
  title?: string
}

function Icon({ title, children, className = 'h-4 w-4', ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

export function MapPinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s6.5-5.2 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.15" />
    </Icon>
  )
}

export function LayoutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="4" width="17" height="16" rx="2.2" />
      <path d="M3.5 9h17" />
      <path d="M9.5 9v11" />
    </Icon>
  )
}

export function SparkleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3.2 13.35 9.1 19.2 10.5 13.35 11.9 12 17.8 10.65 11.9 4.8 10.5 10.65 9.1Z" />
      <path d="M18.2 15.4 18.75 17.3 20.7 17.85 18.75 18.4 18.2 20.3 17.65 18.4 15.7 17.85 17.65 17.3Z" />
    </Icon>
  )
}

export function SmartphoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2.2" />
      <path d="M10.4 18.6h3.2" />
    </Icon>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="2" />
      <path d="m4.2 7.2 7.8 6.1 7.8-6.1" />
    </Icon>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.2 6.2 17.8 17.8" />
      <path d="M17.8 6.2 6.2 17.8" />
    </Icon>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 12h15" />
      <path d="m13.2 5.8 6.3 6.2-6.3 6.2" />
    </Icon>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 17 17 7" />
      <path d="M8.2 7H17v8.8" />
    </Icon>
  )
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
    </Icon>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />
    </Icon>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Icon>
  )
}

export function MinusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12h14" />
    </Icon>
  )
}

export function CircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="7.2" />
    </Icon>
  )
}

export function FrameIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4.2" y="6.2" width="15.6" height="11.6" rx="1.6" />
    </Icon>
  )
}

export function TypeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 18.5 10.2 5.5h3.6L19 18.5" />
      <path d="M7.4 13.6h9.2" />
    </Icon>
  )
}

export function LinkedInIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="2.4" />
      <path d="M8 10.4V16.6" />
      <path d="M8 7.6v.2" />
      <path d="M11.4 16.6v-3.5c0-1.5.8-2.5 2.2-2.5 1.3 0 2.1.9 2.1 2.5v3.5" />
    </Icon>
  )
}

export function BehanceIcon({ className = 'h-4 w-4', title, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M2.6 5.4h5.3c2.2 0 3.6 1.15 3.6 2.95 0 1.15-.62 2.05-1.7 2.45 1.35.38 2.15 1.4 2.15 2.85 0 2.05-1.55 3.3-3.95 3.3H2.6V5.4Zm2.15 1.85v2.55h2.7c.95 0 1.5-.45 1.5-1.28s-.55-1.27-1.5-1.27H4.75Zm0 4.25v2.95h2.95c1.05 0 1.65-.5 1.65-1.48s-.6-1.47-1.65-1.47H4.75Z" />
      <path d="M14.15 6.15h5.7v1.35h-5.7z" />
      <path d="M17.05 9.15c-2.25 0-3.8 1.55-3.8 3.7s1.55 3.7 3.9 3.7c1.65 0 2.9-.75 3.5-2.05l-1.7-.75c-.35.65-.95 1.05-1.8 1.05-1.05 0-1.75-.6-1.95-1.6h5.7c.05-.3.08-.58.08-.88 0-2.15-1.45-3.17-3.93-3.17Zm-1.85 2.95c.22-.95.88-1.5 1.85-1.5s1.62.55 1.78 1.5H15.2Z" />
    </svg>
  )
}

export function CodeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m8.2 8-4 4 4 4" />
      <path d="m15.8 8 4 4-4 4" />
    </Icon>
  )
}

export function BracesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.4 5.2c-1.6.4-2.4 1.5-2.4 3.2v1.5c0 1.2-.6 1.9-1.8 2.1 1.2.2 1.8.9 1.8 2.1v1.5c0 1.7.8 2.8 2.4 3.2" />
      <path d="M15.6 5.2c1.6.4 2.4 1.5 2.4 3.2v1.5c0 1.2.6 1.9 1.8 2.1-1.2.2-1.8.9-1.8 2.1v1.5c0 1.7-.8 2.8-2.4 3.2" />
    </Icon>
  )
}

export function BulletMark({ className = 'mt-1.5 h-3.5 w-3.5 shrink-0 text-brand' }: { className?: string }) {
  return <SparkleIcon className={className} />
}
