'use client'
import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import { PastPaperHeroBannner } from '../../../app/components/PastPaperHeroBannner/PastPaperHeroBannner'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import PHYSICHEROIMAGE from '../../../../public/assets/Images/mentormatch-physics-topicA-hero.webp'
export default function page() {
  const pathname = usePathname()
  const splitPath = pathname?.split('/')[2]

  const IB_DP_CHEMISTRY = {
    topic: 'ib-dp-chemistry',
    title: ' Chemistry',
    subtitle: '',
    data: [
      {
        id: 1,
        title: 'STANDARD LEVEL',
        link: 'standard-level',
        subject: 'Chemistry SL',
        description:
          'Core Structure and Reactivity topics — bonding, energetics, kinetics, equilibrium and organic chemistry — with a faster overall pace.',
      },
      {
        id: 2,
        title: 'HIGHER LEVEL',
        link: 'higher-level',
        subject: 'Chemistry HL',
        description:
          'An IB Chemistry HL tutor covers extended depth in electron configuration, entropy and Gibbs energy, electrochemistry and reaction mechanisms, with more demanding calculation-based questions.',
      },
    ],
  }

  const chemistryHeader = {
    chip: 'IB DP Chemistry Papers',
    header: 'IB Chemistry Past Paper Questions',
    subheader: 'Topic-wise exam questions with answers and markschemes',
    questionCount: '1542',
    topic: '6',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/chemistry-hero-periodic-table.webp',
  }

  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={chemistryHeader} />
        <div className="w-full py-12">
          <div className="w-full flex  lg:flex-row flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-16 2xl:px-4  px-4  text-white">
            {IB_DP_CHEMISTRY?.data?.map((ele, index) => (
              <Link
                href={`/previous-year-question-papers/${splitPath}/${ele?.link}`}
                className="w-full relative  lg:w-[50%] px-4 py-4  border text-black border-[#d9e2f4] rounded-2xl flex flex-col  items-start"
                key={ele?.id}
              >
                <p
                  className={`${ele.title === 'HIGHER LEVEL' ? 'bg-(--primary)' : 'bg-(--green)'} text-white px-4 py-2 font-[0.9rem] rounded-4xl font-semibold tracking-[2px] `}
                >
                  {ele.title}
                </p>
                <h2 className="mx-0 mb-0 mt-4 text-[1.5rem] font-bold mb-2">{ele?.subject}</h2>
                <p className="text-[0.9rem] text-[#4a5268]">{ele?.description}</p>

                <p className="text-(--primary) font-semibold mt-8 ">View Topics →</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <MMFooter />
    </div>
  )
}
