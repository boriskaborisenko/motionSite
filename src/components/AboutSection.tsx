import { FadeIn } from './FadeIn'
import { FloatingDecor } from './FloatingDecor'
import { ContactButton } from './ContactButton'
import { AnimatedText } from './AnimatedText'
import { ABOUT_DECOR, ABOUT_TEXT } from '../data/content'

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] overflow-hidden"
    >
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0">
        <FloatingDecor y={14} rotate={8} duration={6} delay={0}>
          <img
            src={ABOUT_DECOR.moon}
            alt=""
            className="w-[120px] sm:w-[160px] md:w-[210px] opacity-90"
            draggable={false}
          />
        </FloatingDecor>
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0"
      >
        <FloatingDecor y={10} rotate={-5} duration={7} delay={0.5}>
          <img
            src={ABOUT_DECOR.object}
            alt=""
            className="w-[100px] sm:w-[140px] md:w-[180px] opacity-85"
            draggable={false}
          />
        </FloatingDecor>
      </FadeIn>

      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0">
        <FloatingDecor y={16} rotate={-10} duration={5.5} delay={0.3}>
          <img
            src={ABOUT_DECOR.lego}
            alt=""
            className="w-[120px] sm:w-[160px] md:w-[210px] opacity-90"
            draggable={false}
          />
        </FloatingDecor>
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0"
      >
        <FloatingDecor y={12} rotate={7} duration={6.5} delay={0.8}>
          <img
            src={ABOUT_DECOR.group}
            alt=""
            className="w-[130px] sm:w-[170px] md:w-[220px] opacity-85"
            draggable={false}
          />
        </FloatingDecor>
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center text-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
          <ContactButton />
        </div>
      </div>
    </section>
  )
}
