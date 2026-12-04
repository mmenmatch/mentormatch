import React from 'react'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'

export default function page() {
  const physicsHeader = {
    chip: 'IGCSE Physics Papers',
    header: 'IGCSE Past Paper Questions',
    subheader: 'Topic-wise exam questions with answers and markschemes for Cambridge and Edexcel',
    questionCount: '2351',
    topic: '5',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/IGCSE%20subjects%20hero.webp',
  }
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        {/* <PastPaperHeroBannner data={IB_DP_PYHSICS} /> */}
        <TopicsHero data={physicsHeader} />

        <div className="w-full py-12">
          <div className="w-full flex  lg:flex-row flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-12 2xl:px-4  px-4  text-white">
            <div className="flex flex-col">
              <h2 className="text-black text-[2rem] font-bold">Choose your exam board</h2>
              <p className="text-gray-400 text-[1rem] font-medium ">
                Both boards are covered for Maths, Biology, Chemistry and Physics.
              </p>
            </div>
            {/* {IB_DP_PYHSICS?.data?.map((ele, index) => (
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
            ))} */}
          </div>
        </div>
      </main>
      <MMFooter />
    </div>
  )
}
