import NavBar from '../components/NavBar/NavBar'
import FreeTrialFormUaeCustomise from '../components/FreeTrialFormUaeCustomise/FreeTrialFormUaeCustomise'
import ROHIT_CEO from '../../../public/assets/Images/hero-tutor-no-pills.webp'
import BioPill from '../../../public/assets/Images/pill-biology.svg'
import PhyPill from '../../../public/assets/Images/pill-physics.svg'
import ChemPill from '../../../public/assets/Images/pill-chemistry.svg'
import MathPill from '../../../public/assets/Images/pill-maths.svg'

import { Metadata } from 'next'
import Image from 'next/image'
export const metadata: Metadata = {
  title: '1:1 Tutoring That Helps You Excel at School | MentorMatch',
  description: `Start early before it's too late. Foundation weak? Concepts unclear? Same tutor fixes it all. CBSE, IB, IGCSE, AP. Book a free trial.`,
  openGraph: {
    title: '1:1 Tutoring That Helps You Excel at School | MentorMatch',
    description: `Start early before it's too late. Foundation weak? Concepts unclear? Same tutor fixes it all. CBSE, IB, IGCSE, AP. Book a free trial.`,
    images: [
      {
        url: 'https://cdn.prod.website-files.com/645c85e0705da20f26b63b8e/6a21389fc30b68ec4cafbe77_OG.webp', // absolute URL
        width: 1200,
        height: 630,
        alt: '1:1 Tutoring That Helps You Excel at School | MentorMatch',
      },
    ],
  },
}
// UAE trust points: shown on desktop beside the form
const UAE_POINTS = [
  'Tutors for UAE school curricula: British, IB and CBSE',
  'Live classes in UAE time, after school or weekends',
  'Fees in AED. Families across Dubai, Abu Dhabi & Sharjah',
]

const STATS = [
  { value: '600K+', label: 'Hours taught' },
  { value: '4.9 ⭐', label: 'Google rating' },
  { value: '5,500+', label: 'Parents' },
]

// Floating subject pills. left / top / width are % of the tutor image, so they scale with it
const PILLS = [
  {
    src: MathPill,
    alt: 'Maths',
    left: '4%',
    top: '21%',
    width: '23.3%',
    rotate: '-4deg',
    speed: '2.4s',
    delay: '0s',
  },
  {
    src: PhyPill,
    alt: 'Physics',
    left: '71.5%',
    top: '17.5%',
    width: '25%',
    rotate: '4deg',
    speed: '2.9s',
    delay: '-1.1s',
  },
  {
    src: ChemPill,
    alt: 'Chemistry',
    left: '2%',
    top: '76%',
    width: '31.1%',
    rotate: '4deg',
    speed: '3.1s',
    delay: '-2s',
  },
  {
    src: BioPill,
    alt: 'Biology',
    left: '73%',
    top: '77%',
    width: '25%',
    rotate: '-4deg',
    speed: '2.6s',
    delay: '-0.6s',
  },
]

const PILL_CSS = `
.hero-pill {
  position: absolute;
  height: auto;
  filter: drop-shadow(0 4px 6px rgba(10, 42, 154, 0.25));
  animation: hero-pill-float 2.6s ease-in-out infinite alternate;
}
@keyframes hero-pill-float {
  from { transform: translateY(-5px); }
  to { transform: translateY(5px); }
}
@media (prefers-reduced-motion: reduce) {
  .hero-pill { animation: none; }
}
`

const freeTrialPage = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <NavBar width={'220'} whatsapp height={'min-h-10'} />
      <div className="w-full flex-1 min-h-[calc(100vh-10px)] lg:min-h-0 bg-[linear-gradient(160deg,#2F5BFF_0%,#3B82F6_100%)] flex flex-col pb-8 lg:py-8 lg:justify-center">
        {/* Mobile: hero, form, stats in one column. Desktop: hero + stats left, form + trust points right */}
        <div className="mx-auto w-full max-w-[1200px] px-4 lg:px-10 flex flex-col gap-0 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_460px] lg:gap-x-10 xl:gap-x-16 lg:gap-y-0">
          {/* ---------- Left: hero ---------- */}
          <div className="free-trial-hero-section w-full flex flex-col gap-4 pt-4 lg:pt-0 items-center lg:col-start-1 lg:row-start-1">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white ring-1 ring-white/25 lg:text-[13.5px]">
              <span aria-hidden="true">🇦🇪</span> For UAE students · Dubai · Abu Dhabi · Sharjah
            </p>

            <h1 className="text-white my-0 text-[8vw] md:text-[40px] xl:text-[50px] font-bold leading-[120%] lg:leading-[1.2] tracking-[-0.015em] text-center">
              Online{' '}
              <span className="bg-[#FFF116] text-black rounded px-2 mr-1 text-[7vw] md:text-[34px] xl:text-[43px]">
                1:1 Tutoring
              </span>
              for
              <br className="hidden lg:block" /> UAE Students
            </h1>

            <p className="text-[4vw] md:text-[17px] lg:text-[19px] leading-[140%] lg:leading-[1.5] text-white/90 font-medium lg:font-normal lg:max-w-[540px] text-center">
              Maths and Science for Grades 6–12 IB, British and CBSE{' '}
            </p>

            {/* Tutor image with floating subject pills */}
            <style>{PILL_CSS}</style>
            <div className="relative w-full lg:max-w-[440px] xl:max-w-[500px]">
              <Image
                src={ROHIT_CEO}
                alt="MentorMatch tutor"
                priority
                className="block w-full h-auto"
              />
              {PILLS.map((p) => (
                <Image
                  key={p.alt}
                  src={p.src}
                  alt={p.alt}
                  unoptimized
                  className="hero-pill"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: p.width,
                    rotate: p.rotate,
                    animationDuration: p.speed,
                    animationDelay: p.delay,
                  }}
                />
              ))}
            </div>
          </div>

          {/* ---------- Right: form ---------- */}
          <div className="free-trial-form-section w-full flex flex-col gap-6 items-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
            <div className="w-full max-w-[520px] lg:max-w-none">
              <FreeTrialFormUaeCustomise />
            </div>
            {/* Trust points: desktop only */}
            <ul className="hidden lg:flex w-full flex-col gap-3">
              {UAE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-white text-[15px] xl:text-[16px] leading-[1.45]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF116] text-black text-[12px] font-bold"
                  >
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Stats: under the form on mobile, under the tutor on desktop ---------- */}
          <div className="w-full lg:max-w-[520px] grid grid-cols-3 divide-x divide-white/30 py-4 lg:py-5 mt-8 ring-1 ring-white/60 bg-white/15 rounded-2xl lg:mt-1">
            {STATS.map((s) => (
              <div key={s.label} className="px-1">
                <p className="text-center text-white text-[4vw] md:text-[20px] lg:text-[24px] font-bold leading-tight">
                  {s.value}
                </p>
                <p className="mt-0.5 text-center text-white/85 text-[3.5vw] md:text-[13px] lg:text-[14px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 lg:mt-6 text-center text-white/80 md:text-[15px] lg:text-[14px] text-[4vw] font-semibold">
          © 2026 Mentor Match. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default freeTrialPage
