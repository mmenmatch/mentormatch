import React from 'react'
import { notFound } from 'next/navigation'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import Link from 'next/link'
import { aLevelCurriculumCardData } from '../../../../data/a-level'

type PageProps = {
  params: Promise<{ curriculum: string }>
}

export default async function page({ params }: PageProps) {
  const { curriculum } = await params
  const data: any[] = aLevelCurriculumCardData?.[curriculum]?.subjectDetails
  if (!data) notFound()

  const isCaie = curriculum == 'caie'

  // Counts worked out from the data file, so they stay in step with the question banks
  const totalQuestions = data.reduce((sum, s) => sum + (s?.totalQuestions ?? 0), 0)
  const totalTopics = data.reduce((sum, s) => sum + (s?.totalTopics ?? 0), 0)
  const subjectNames = data.map((s) => s?.subjectName)
  const subjectList =
    subjectNames.length > 1
      ? `${subjectNames.slice(0, -1).join(', ')} and ${subjectNames[subjectNames.length - 1]}`
      : subjectNames[0]

  const mainPageHeader = {
    chip: isCaie ? 'Cambridge (CAIE)' : 'Edexcel International',
    header: `${isCaie ? 'Cambridge International' : 'Edexcel International'} AS & A Level Past Paper Questions`,
    subheader: `${subjectList} — topic-wise, with answers and markschemes`,
    questionCount: totalQuestions.toLocaleString('en-US'),
    topic: String(totalTopics),
    paper: isCaie ? '1 - 6' : 'Pure 1, Units 1 - 6',
    heroImage: isCaie
      ? 'https://dev.mentormatch.com/a-level-caie.webp'
      : 'https://dev.mentormatch.com/a-level-edexcel.webp',
  }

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
              {data.map((ele: any) => (
                <Link
                  key={ele?.slug}
                  href={`/previous-year-question-papers/a-level/${curriculum}/${ele?.slug}`}
                  className="w-full lg:w-[48%] flex flex-col items-start border text-black border-[#d9e2f4] p-4 rounded-2xl"
                >
                  <div className="w-full flex justify-between">
                    <p
                      className={`uppercase ${isCaie ? 'bg-(--green)' : 'bg-(--primary) '} text-[0.7rem] tracking-[1px] text-white px-3 py-1 rounded-4xl mb-8`}
                    >
                      {isCaie ? 'caie' : 'edexcel international'}
                    </p>
                    <p className="text-gray-500 text-[0.8rem] font-semibold">
                      {ele?.totalQuestions?.toLocaleString('en-US')} Questions · Topics{' '}
                      {ele?.totalTopics}
                    </p>
                  </div>
                  <h2 className="text-black mx-0 mt-2 font-bold text-[1.5rem] ">
                    {isCaie ? 'CAIE' : 'Edexcel International'} {ele?.subjectName}
                  </h2>
                  <div className="flex flex-wrap flex-row gap-3 mb-4 ">
                    {ele?.topics?.slice(0, 5).map((topic: any) => (
                      <p
                        key={topic?.slug}
                        className="bg-gray-100 w-auto text-[0.75rem] px-2 py-1 font-medium text-gray-700 rounded"
                      >
                        {topic?.name}
                      </p>
                    ))}
                  </div>
                  <div className="flex flex-wrap flex-row gap-3 ">
                    {ele?.papers?.map((pap: any) => (
                      <p
                        key={pap}
                        className="bg-[#d9e2f4] w-auto px-2 py-1 text-[0.75rem] font-semibold text-[var(--darkblue)] rounded"
                      >
                        {pap}
                      </p>
                    ))}
                  </div>

                  <p className="text-(--primary) text-[0.8rem] font-semibold mt-8">View Topics ⟶</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <MMFooter />
    </div>
  )
}
