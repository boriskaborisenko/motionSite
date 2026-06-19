import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { PROJECTS } from '../data/content'
import { LiveProjectButton } from './LiveProjectButton'

const IMG_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'
const CARD_STEP = 28

function CardContent({
  project,
}: {
  project: (typeof PROJECTS)[number]
}) {
  return (
    <div className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 md:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6">
          <span
            className="hero-heading font-black leading-none"
            style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
          >
            {project.num}
          </span>
          <div>
            <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm mb-1">
              {project.category}
            </p>
            <h3
              className="text-[#D7E2EA] font-medium uppercase"
              style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
            >
              {project.name}
            </h3>
          </div>
        </div>
        <LiveProjectButton className="shrink-0 self-start sm:self-auto" />
      </div>

      <div className="flex flex-col md:flex-row gap-3 md:gap-4">
        <div className="w-full md:w-[40%] flex flex-col gap-3 md:gap-4">
          <img
            src={project.images.col1Top}
            alt=""
            className={`w-full object-cover ${IMG_RADIUS}`}
            style={{ height: 'clamp(130px, 16vw, 230px)' }}
            loading="lazy"
          />
          <img
            src={project.images.col1Bottom}
            alt=""
            className={`w-full object-cover ${IMG_RADIUS}`}
            style={{ height: 'clamp(160px, 22vw, 340px)' }}
            loading="lazy"
          />
        </div>
        <div className="w-full md:w-[60%]">
          <img
            src={project.images.col2}
            alt=""
            className={`w-full h-full min-h-[280px] md:min-h-0 object-cover ${IMG_RADIUS}`}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

function getEnterRange(index: number, total: number) {
  if (index === 0) return { start: 0, end: 0 }
  const start = (index - 1) / (total - 1)
  const end = index / (total - 1)
  return { start, end }
}

function useStackTransforms(index: number, total: number, progress: MotionValue<number>) {
  const { start: enterStart, end: enterEnd } = getEnterRange(index, total)

  const y = useTransform(progress, (p) => {
    if (index === 0) return 0
    const slide = typeof window !== 'undefined' ? window.innerHeight * 0.92 : 900
    if (p <= enterStart) return slide
    if (p >= enterEnd) return 0
    const t = (p - enterStart) / (enterEnd - enterStart)
    return slide * (1 - t)
  })

  const scale = useTransform(progress, (p) => {
    let s = 1
    for (let j = index + 1; j < total; j++) {
      const { start, end } = getEnterRange(j, total)
      if (p >= end) s -= 0.05
      else if (p > start) {
        const t = (p - start) / (end - start)
        s -= t * 0.05
      }
    }
    return Math.max(s, 1 - (total - 1 - index) * 0.05)
  })

  return { y, scale }
}

function StackLayer({
  project,
  index,
  total,
  progress,
}: {
  project: (typeof PROJECTS)[number]
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const { y, scale } = useStackTransforms(index, total, progress)

  return (
    <motion.div
      className="absolute left-0 right-0 will-change-transform"
      style={{
        top: index * CARD_STEP,
        zIndex: index + 1,
        y,
        scale,
        transformOrigin: 'top center',
      }}
    >
      <CardContent project={project} />
    </motion.div>
  )
}

export function ProjectsStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const total = PROJECTS.length

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // (n-1) entrance phases + final hold before releasing to next section
  const scrollHeightVh = (total - 1) * 100 + 60

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${scrollHeightVh}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div
          className="relative max-w-6xl mx-auto px-5 sm:px-8 md:px-10 w-full"
          style={{ paddingTop: 'var(--project-sticky-base)' }}
        >
          <div className="relative w-full" style={{ minHeight: '70vh' }}>
            {PROJECTS.map((project, index) => (
              <StackLayer
                key={project.num}
                project={project}
                index={index}
                total={total}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
