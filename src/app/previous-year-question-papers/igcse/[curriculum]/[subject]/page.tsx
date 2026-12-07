import React from 'react'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import Link from 'next/link'
import { curriculumBasedCardData } from '../../../../../data/igcse-caie'
type PageProps = {
  params: Promise<{ curriculum: string; subject: string }>
}

export default async function page({ params }: PageProps) {
  const { curriculum, subject } = await params
  const mainPageHeader = {
    chip: 'Cambridge (CAIE)',
    header: 'Cambridge IGCSE Past Paper Questions',
    subheader: 'Maths, Biology, Chemistry and Physics — topic-wise, with answers and markschemes',
    questionCount: '2351',
    topic: '5',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/IGCSE%20subjects%20hero.webp',
  }

  const data = curriculumBasedCardData?.[curriculum]?.subjectDetails?.filter(
    (ele, ind) => ele?.slug == subject,
  )[0]?.topics
  console.log(data)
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
                  href={`/previous-year-question-papers/igcse/${curriculum}/${subject}/${ele?.slug}`}
                  className="w-[32%] flex flex-col items-start justify-between border text-black border-[#d9e2f4] p-4 rounded-2xl"
                >
                  <div className="w-full">
                    <div className="flex items-center gap-2">
                      <p className="bg-(--primary) min-w-[40px] text-[1.1rem] font-bold w-[40px] h-[40px] text-center flex items-center justify-center  text-white rounded">
                        {ind + 1}
                      </p>
                      <div>
                        <p className="text-[0.8rem] font-semibold text-gray-500">Topic</p>
                        <p className="text-[1rem] font-semibold">{ele?.name}</p>
                      </div>
                    </div>
                    <h3 className="text-[1.8rem] mt-8">
                      {ele?.totalQuestions}{' '}
                      <span className="text-[0.9rem] font-medium text-gray-500"> Questions</span>
                    </h3>
                    <div className="flex flex-row gap-2 flex-wrap">
                      {ele?.papers?.map((pap, ind) => (
                        <div className="bg-[#d9e2f4] w-auto px-3 py-2 font-bold text-[var(--darkblue)] rounded">
                          <p className="text-[0.8rem]">{pap.paper}</p>
                          <p className="text-[0.8rem] font-medium mt-1">
                            {pap?.questions} questions
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-(--primary) text-[0.8rem] font-semibold mt-4  ">
                    View Topics ⟶
                  </p>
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
