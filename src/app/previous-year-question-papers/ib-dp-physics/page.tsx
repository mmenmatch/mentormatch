'use client'
import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import { PastPaperHeroBannner } from '../../../app/components/PastPaperHeroBannner/PastPaperHeroBannner'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function page() {
  const pathname = usePathname()
  const splitPath = pathname?.split('/')[2]
  const IB_DP_PYHSICS = {
    topic: 'ib-dp-physics',
    title: ' Physics',
    subtitle: '',
    data: [
      {
        id: 1,
        title: 'STANDARD LEVEL',
        link: 'standard-level',
        subject: 'Physics SL',
        description:
          'Core topics only — mechanics, waves, electricity, energy — with a faster overall pace.',
      },
      {
        id: 2,
        title: 'HIGHER LEVEL',
        link: 'higher-level',
        subject: 'Physics HL',
        description:
          'An IB Physics HL tutor covers extended depth in fields, thermodynamics, and relativity, with more demanding calculation-based questions',
      },
    ],
  }
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <PastPaperHeroBannner data={IB_DP_PYHSICS} />
        <div className="w-full py-12">
          <div className="w-full flex gap-4 lg:max-w-[80rem] xl:max-w-[90rem] mx-auto lg:px-16 2xl:px-4  px-4  text-white">
            {IB_DP_PYHSICS?.data?.map((ele, index) => (
              <Link
                href={`/previous-year-question-papers/${splitPath}/${ele?.link}`}
                className="w-full  lg:w-[50%] px-4 py-4  border text-black border-[#d9e2f4] rounded-2xl flex flex-col  items-start"
                key={ele?.id}
              >
                <p
                  className={`${ele.title === 'HIGHER LEVEL' ? 'bg-(--primary)' : 'bg-(--green)'} text-white px-4 py-2 font-[0.9rem] rounded-4xl font-semibold tracking-[2px] `}
                >
                  {ele.title}
                </p>
                <h2 className="mx-0 mb-0 mt-4 text-[1.5rem] font-bold mb-2">{ele?.subject}</h2>
                <p className="text-[1rem] text-[#4a5268]">{ele?.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <MMFooter />
    </div>
  )
}
