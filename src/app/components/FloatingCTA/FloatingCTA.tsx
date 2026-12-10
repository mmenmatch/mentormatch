'use client'

import { useEffect, useState } from 'react'

export default function FloatingCTA() {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const form = document.getElementById('cta')

    if (!form) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowButton(!entry.isIntersecting)
      },
      {
        threshold: 0,
      },
    )

    observer.observe(form)

    return () => observer.disconnect()
  }, [])

  if (!showButton) return null

  return (
    <div className="flex md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[95%] bg-[#fffdd7] p-3 rounded-2xl items-center  border border-(--darkyellow)">
      <p className="text-[#163b82] text-[4vw] font-bold">Unlock Better Grades Today</p>
      <button
        type="button"
        onClick={() => {
          document.getElementById('cta')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          })
        }}
        className="w-[50%] text-[3.5vw] py-3 px-4 bg-[#FFF116] text-black border-2 border-black rounded-2xl font-bold shadow-[4px_4px_0px_black] active:shadow-[2px_2px_0px_black] active:translate-y-0.75"
      >
        Book a FREE Trial
      </button>
    </div>
  )
}
