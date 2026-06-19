import { FadeIn } from './FadeIn'
import { ContactButton } from './ContactButton'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Price', href: '#price' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const SOCIAL = [
  { label: 'Instagram', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0C0C0C] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-20">
        <FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <p
                className="hero-heading font-black uppercase leading-none"
                style={{ fontSize: 'clamp(2rem, 6vw, 64px)' }}
              >
                Jack
              </p>
              <p className="mt-3 text-[#D7E2EA]/50 text-sm font-light leading-relaxed max-w-xs">
                3D creator crafting striking visuals for brands, products, and digital
                experiences.
              </p>
            </div>

            <div>
              <p className="text-[#D7E2EA]/40 text-xs uppercase tracking-[0.2em] mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5">
                {LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#D7E2EA]/70 hover:text-[#D7E2EA] text-sm font-medium uppercase tracking-wider transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[#D7E2EA]/40 text-xs uppercase tracking-[0.2em] mb-4">
                Connect
              </p>
              <a
                href="mailto:hello@jack.studio"
                className="block text-[#D7E2EA] text-sm font-medium hover:opacity-80 transition-opacity mb-4"
              >
                hello@jack.studio
              </a>
              <ul className="space-y-2">
                {SOCIAL.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="text-[#D7E2EA]/50 hover:text-[#D7E2EA] text-sm transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-[#D7E2EA]/30 text-xs uppercase tracking-widest">
              &copy; {new Date().getFullYear()} Jack. All rights reserved.
            </p>
            <ContactButton />
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}
