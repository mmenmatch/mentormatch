import React from 'react'
import NavBar from '../components/NavBar/NavBar'
import FreeTrialFormUaeCustomise from '../components/FreeTrialFormUaeCustomise/FreeTrialFormUaeCustomise'

import { Metadata } from 'next'

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components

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

const freeTrialPage = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <NavBar width={'220'} whatsapp height={'min-h-10'} />
      <div className="w-full flex-1 min-h-[calc(100vh-10px)] lg:min-h-0 bg-[linear-gradient(160deg,#2F5BFF_0%,#3B82F6_100%)] flex flex-col pb-8 lg:py-12 lg:justify-center">
        {/* Mobile: one column. Desktop: hero left, form right */}
        <div className="mx-auto w-full max-w-[1200px] px-4 lg:px-10 flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_460px] lg:items-center lg:gap-12">
          {/* ---------- Left: hero ---------- */}
          <div className="free-trial-hero-section w-full flex flex-col gap-4 pt-4 lg:pt-0 items-start">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white ring-1 ring-white/25 lg:text-[13.5px]">
              <span aria-hidden="true">🇦🇪</span> For UAE students · Dubai · Abu Dhabi · Sharjah
            </p>

            <h1 className="text-white my-0 text-[8vw] md:text-[40px] lg:text-[54px] font-bold leading-[120%] lg:leading-[1.1] tracking-[-0.015em] text-left">
              Online <span className="text-[#FFF116]">1:1 Tutoring</span>
              <br className="hidden lg:block" /> for UAE Students
            </h1>

            <p className="text-[4vw] md:text-[17px] lg:text-[19px] leading-[140%] lg:leading-[1.5] text-white/90 font-medium lg:font-normal lg:max-w-[540px]">
              A personal tutor for your child, live on video. Maths &amp; Science, Grades 6–12.
            </p>

            {/* Desktop-only trust points (mobile keeps the form high on the screen) */}
            <ul className="hidden lg:flex flex-col gap-2.5">
              {UAE_POINTS.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[16px] text-white">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF116] text-[#12142B]">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            {/* Stats */}
            <div className="w-full lg:max-w-[520px] grid grid-cols-3 divide-x divide-white/30 py-4 lg:py-5 ring-1 ring-white/60 bg-white/15 rounded-2xl lg:mt-1">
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

          {/* ---------- Right: form ---------- */}
          <div className="free-trial-form-section w-full flex flex-col gap-6 items-center">
            <div className="w-full max-w-[520px] lg:max-w-none">
              <FreeTrialFormUaeCustomise />
            </div>
            <p className="hidden lg:block text-center text-white/80 text-[14px] font-semibold">
              © 2026 Mentor Match. All rights reserved.
            </p>
          </div>
        </div>

        <p className="lg:hidden mt-8 text-center text-white/80 md:text-[15px] text-[4vw] font-semibold">
          © 2026 Mentor Match. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default freeTrialPage
