import React from 'react'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import Link from 'next/link'
import { curriculumBasedCardData } from '../../../../data/igcse-caie'
type PageProps = {
  params: Promise<{ curriculum: string }>
}

export default async function page({ params }: PageProps) {
  const { curriculum } = await params
  const mainPageHeader = {
    chip: 'Cambridge (CAIE)',
    header: 'Cambridge IGCSE Past Paper Questions',
    subheader: 'Maths, Biology, Chemistry and Physics — topic-wise, with answers and markschemes',
    questionCount: '2351',
    topic: '5',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/IGCSE%20subjects%20hero.webp',
  }

  const data = curriculumBasedCardData?.[curriculum]?.subjectDetails
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={mainPageHeader} />

        <div className="w-full py-12">
          <div className="w-full flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-4 2xl:px-4  px-4  text-white">
            <div className="flex flex-col mb-8">
              <h2 className="text-black text-[2rem] font-bold">Choose your subject</h2>
            </div>
            <div className="w-full flex gap-2 lg:gap-4 flex-wrap text-white  ">
              {data?.map((ele, ind) => (
                <Link
                  href={`/previous-year-question-papers/igcse/caie/${ele?.slug}`}
                  className="w-[48%] flex flex-col items-start border text-black border-[#d9e2f4] p-4 rounded-2xl"
                >
                  <div className="w-full flex justify-between">
                    <p className="uppercase bg-(--green) text-[0.8rem] tracking-[1px] text-white px-3 rounded-4xl mb-8">
                      CAIE
                    </p>
                    <p className="text-gray-500 text-[0.8rem] font-semibold">
                      {' '}
                      Topics {ele?.totalTopics}
                    </p>
                  </div>
                  <h2 className="text-black mx-0 mt-2 font-bold text-[1.5rem] ">
                    CAIE {ele?.subjectName}
                  </h2>
                  <div className="flex flex-wrap felx-row gap-3 mb-4 ">
                    {ele?.topics?.map(
                      (topic, ind) =>
                        ind <= 4 && (
                          <p className="bg-gray-100 w-auto text-[0.75rem] px-2 py-1 font-meidum text-gray-700 rounded">
                            {topic?.name}
                          </p>
                        ),
                    )}
                  </div>
                  <div className="flex flex-wrap felx-row gap-3 ">
                    {ele?.papers?.map((pap, ind) => (
                      <p className="bg-[#d9e2f4] w-auto px-2 py-1 text-[0.75rem] font-semibold text-[var(--darkblue)] rounded">
                        {pap}
                      </p>
                    ))}
                  </div>

                  <p className="text-(--primary) text-[0.8rem] font-semibold mt-8">View Topics ⟶</p>
                </Link>
              ))}
            </div>{' '}
          </div>
        </div>
      </main>
      <MMFooter />
    </div>
  )
}
