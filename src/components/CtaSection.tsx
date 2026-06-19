import { FadeIn } from './FadeIn'
import { ContactButton } from './ContactButton'

const TOOLS = ['Blender', 'Cinema 4D', 'After Effects', 'Figma', 'Redshift', 'Octane']

export function CtaSection() {
  return (
    <section className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28 md:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <p
            className="text-[#0C0C0C]/40 font-medium uppercase tracking-[0.25em] text-xs sm:text-sm mb-6"
          >
            Available for freelance
          </p>
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-[1.05] tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
          >
            Let&apos;s build something incredible
          </h2>
          <p
            className="mt-6 text-[#0C0C0C]/60 font-light leading-relaxed max-w-lg mx-auto"
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)' }}
          >
            Open to branding, 3D visualization, and motion projects. Drop a line and
            let&apos;s talk about your next idea.
          </p>
          <div className="mt-10 flex justify-center">
            <ContactButton />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export function ToolsSection() {
  return (
    <section className="bg-[#0C0C0C] py-16 sm:py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10">
        <FadeIn>
          <p className="text-[#D7E2EA]/40 font-medium uppercase tracking-[0.25em] text-xs text-center mb-8">
            Tools &amp; stack
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="px-5 py-2.5 rounded-full border border-[#D7E2EA]/15 text-[#D7E2EA]/70 text-sm font-medium uppercase tracking-wider hover:border-[#D7E2EA]/30 hover:text-[#D7E2EA] transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
