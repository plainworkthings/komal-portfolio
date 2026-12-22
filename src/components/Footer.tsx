import { profile } from '../data'

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-body">
      <p>© 2026 Komal Raghorte · Graphics Designer | UI/UX Designer</p>
      <a href={`mailto:${profile.email}`} className="mt-2 inline-flex font-medium text-ink hover:underline">
        Get in Touch
      </a>
    </footer>
  )
}
