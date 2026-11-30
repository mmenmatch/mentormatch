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
   const PYQ_PHYSICS_SEO = {
     'ib-dp-physics': {
       metaTitle: 'IB Physics Past Papers [2027] | MentorMatch', // 43 chars
       metaDescription:
         'Sitting IB Physics in May 2027? Practise past paper questions by topic for SL & HL, with step-by-step markschemes showing where every mark goes.', // 144 chars
       ogTitle: 'IB Physics Past Papers [2027] | MentorMatch',
       ogDescription:
         'Sitting IB Physics in May 2027? Practise past paper questions by topic for SL & HL, with step-by-step markschemes showing where every mark goes.',
       hero: {
         pill: 'IB DP Physics Papers', // 20 chars (was "Past Paper Questions", 20)
         h1: 'IB Physics Past Paper Questions', // 31 chars, unchanged; highlight "Past Paper"
         subheading: 'Topic-wise exam questions with answers and markschemes', // 54 chars (was 54)
       },
       cards: [
         {
           tag: 'STANDARD LEVEL',
           title: 'Physics SL',
           description:
             'Core themes only — motion, particles, waves, fields and nuclear physics — at SL depth.', // 86 chars (was 86)
           link: '/app/pyq/ib-dp-physics/sl',
         },
         {
           tag: 'HIGHER LEVEL',
           title: 'Physics HL',
           description:
             'Core themes plus HL-only depth in rigid bodies, relativity, thermodynamics and induction, with longer multi-step calculation questions.', // 135 chars (was 135)
           link: '/app/pyq/ib-dp-physics/hl',
         },
       ],
     },
   }

   const physicsHeader = {
     chip: 'IB DP Physics Papers',
     header: 'IB Physics Past Paper Questions',
     subheader: 'Topic-wise exam questions with answers and markschemes',
     questionCount: '2351',
     topic: '5',
     paper: '2',
     heroImage: PHYSICHEROIMAGE,
   }




  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        {/* <PastPaperHeroBannner data={IB_DP_PYHSICS} /> */}
        <TopicsHero data={physicsHeader} />

        <div className="w-full py-12">
          <div className="w-full flex  lg:flex-row flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-16 2xl:px-4  px-4  text-white">
            {IB_DP_PYHSICS?.data?.map((ele, index) => (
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
