// import React from 'react'
// import { notFound } from 'next/navigation'
// import { MMFooter } from '@/app/components/MMFooter/MMFooter'
// import NavBar from '@/app/components/NavBar/NavBar'
// import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
// import Link from 'next/link'
// import { aLevelCurriculumCardData, aLevelSubjectHeroData } from '../../../../../data/a-level'

// type PageProps = {
//   params: Promise<{ curriculum: string; subject: string }>
// }

// export default async function page({ params }: PageProps) {
//   const { curriculum, subject } = await params
//   const mainPageHeader = aLevelSubjectHeroData?.[curriculum]?.[subject]

//   const subjectData = aLevelCurriculumCardData?.[curriculum]?.subjectDetails?.find(
//     (ele: any) => ele?.slug == subject,
//   )
//   if (!mainPageHeader || !subjectData) notFound()

//   // Maths and Further Maths list components (Pure 1, Mechanics…) here; other subjects list topics
//   const hasComponents = !!subjectData?.hasComponents
//   const data = subjectData?.topics

//   return (
//     <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
//       <NavBar whatsapp />
//       <main className="w-full flex flex-col flex-1 overflow-x-clip">
//         <TopicsHero data={mainPageHeader} />

//         <div className="w-full py-12">
//           <div className="w-full flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-4 2xl:px-4  px-4  text-white">
//             <div className="flex flex-col mb-8">
//               <h2 className="text-black text-[2rem] font-bold">
//                 {hasComponents ? 'Choose your component' : 'Choose your topic'}
//               </h2>
//             </div>
//             <div className="w-full flex gap-2 lg:gap-4 flex-wrap text-white  ">
//               {data?.map((ele: any, ind: number) => (
//                 <Link
//                   key={ele?.slug}
//                   href={`/previous-year-question-papers/a-level/${curriculum}/${subject}/${ele?.slug}`}
//                   className="w-full lg:w-[32%] flex flex-col items-start justify-between border text-black border-[#d9e2f4] p-4 rounded-2xl"
//                 >
//                   <div className="w-full">
//                     <div className="flex items-center gap-2">
//                       <p className="bg-(--primary) min-w-[40px] text-[1.1rem] font-bold w-[40px] h-[40px] text-center flex items-center justify-center  text-white rounded">
//                         {ind + 1}
//                       </p>
//                       <div>
//                         <p className="text-[0.8rem] font-semibold text-gray-500">
//                           {hasComponents ? `Component · ${ele?.level}` : 'Topic'}
//                         </p>
//                         <p className="text-[1rem] font-semibold">{ele?.name}</p>
//                       </div>
//                     </div>
//                     <h3 className="text-[1.8rem] mt-8">
//                       {ele?.totalQuestions?.toLocaleString('en-US')}{' '}
//                       <span className="text-[0.9rem] font-medium text-gray-500"> Questions</span>
//                       {hasComponents && (
//                         <span className="text-[0.9rem] font-medium text-gray-500">
//                           {' '}
//                           · {ele?.totalTopics} topics
//                         </span>
//                       )}
//                     </h3>
//                     <div className="flex flex-row gap-2 flex-wrap">
//                       {ele?.papers?.map((pap: any) => (
//                         <div
//                           key={pap?.paper}
//                           className="bg-[#d9e2f4] w-auto px-3 py-2 font-bold text-[var(--darkblue)] rounded"
//                         >
//                           <p className="text-[0.8rem]">{pap?.paper}</p>
//                           <p className="text-[0.8rem] font-medium mt-1">
//                             {pap?.questions?.toLocaleString('en-US')} questions
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <p className="text-(--primary) text-[0.8rem] font-semibold mt-4  ">
//                     {hasComponents ? 'View Topics ⟶' : 'View Questions ⟶'}
//                   </p>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </main>
//       <MMFooter />
//     </div>
//   )
// }

import React from 'react'
import { notFound } from 'next/navigation'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import Link from 'next/link'
import { readPublicJson } from '@/lib/pyq-store'
import { aLevelCurriculumCardData, aLevelSubjectHeroData } from '../../../../../data/a-level'

type PageProps = {
  params: Promise<{ curriculum: string; subject: string }>
}
type SubjectIndex = { total: number; topics: { slug: string; count: number }[] }

// Slugs of topics that have at least one question in public/pyq-data
async function getLiveSlugs(curriculum: string, subject: string): Promise<Set<string> | null> {
  try {
    const index = await readPublicJson<SubjectIndex>(
      `pyq-data/a-level/${curriculum}/${subject}/index.json`,
    )
    return new Set(index.topics.filter((t) => t.count > 0).map((t) => t.slug))
  } catch (err) {
    console.error('A-level subject index failed:', curriculum, subject, err)
    return null
  }
}

export default async function page({ params }: PageProps) {
  const { curriculum, subject } = await params
  const mainPageHeader = aLevelSubjectHeroData?.[curriculum]?.[subject]

  const subjectData = aLevelCurriculumCardData?.[curriculum]?.subjectDetails?.find(
    (ele: any) => ele?.slug == subject,
  )
  if (!mainPageHeader || !subjectData) notFound()

  // Hide topics with no questions yet (if the index can't be read, show everything)
  const live = await getLiveSlugs(curriculum, subject)
  const data = (subjectData?.topics ?? []).filter((t: any) => !live || live.has(t?.slug))

  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={{ ...mainPageHeader, topic: String(data.length) }} />

        <div className="w-full py-12">
          <div className="w-full flex-col gap-4 lg:max-w-[80rem] mx-auto lg:px-4 2xl:px-4 px-4 text-white">
            <div className="flex flex-col mb-8">
              <h2 className="text-black text-[2rem] font-bold">Choose your topic</h2>
            </div>
            <div className="w-full flex gap-2 lg:gap-4 flex-wrap text-white">
              {data.map((ele: any, ind: number) => (
                <Link
                  key={ele?.slug}
                  href={`/previous-year-question-papers/a-level/${curriculum}/${subject}/${ele?.slug}`}
                  className="w-full lg:w-[32%] flex flex-col items-start justify-between border text-black border-[#d9e2f4] p-4 rounded-2xl"
                >
                  <div className="w-full">
                    <div className="flex items-center gap-2">
                      <p className="bg-(--primary) min-w-[40px] text-[1.1rem] font-bold w-[40px] h-[40px] text-center flex items-center justify-center text-white rounded">
                        {ind + 1}
                      </p>
                      <div>
                        <p className="text-[0.8rem] font-semibold text-gray-500">Topic</p>
                        <p className="text-[1rem] font-semibold">{ele?.name}</p>
                      </div>
                    </div>
                    <h3 className="text-[1.8rem] mt-8">
                      {ele?.totalQuestions?.toLocaleString('en-US')}{' '}
                      <span className="text-[0.9rem] font-medium text-gray-500"> Questions</span>
                    </h3>
                    <div className="flex flex-row gap-2 flex-wrap">
                      {ele?.papers?.map((pap: any) => (
                        <div
                          key={pap?.paper}
                          className="bg-[#d9e2f4] w-auto px-3 py-2 font-bold text-[var(--darkblue)] rounded"
                        >
                          <p className="text-[0.8rem]">{pap?.paper}</p>
                          <p className="text-[0.8rem] font-medium mt-1">
                            {pap?.questions?.toLocaleString('en-US')} questions
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-(--primary) text-[0.8rem] font-semibold mt-4">
                    View Questions ⟶
                  </p>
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
