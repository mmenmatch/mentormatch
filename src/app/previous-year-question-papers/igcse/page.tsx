'use client'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function page() {
  const pathname = usePathname()
  const splitPath = pathname?.split('/')[2]
  const mainPageHeader = {
    chip: 'IGCSE Past Papers',
    header: 'IGCSE Past Paper Questions',
    subheader: 'Topic-wise exam questions with answers and markschemes for Cambridge and Edexcel',
    questionCount: '2351',
    topic: '5',
    paper: '2',
    heroImage: 'https://dev.mentormatch.com/IGCSE%20subjects%20hero.webp',
    isCountsAvailable: true,
    countData: [
      { id: 1, count: '20,513', name: 'Total Questions' },
      { id: 2, count: '2', name: 'Exam boards' },
      { id: 3, count: '4', name: 'Subjects' },
    ],
  }

  const IGCSE_SUB_DIVISION = {
    data: [
      {
        id: 1,
        chip: 'CAMBRIDGE (CAIE)',
        title: 'Cambridge IGCSE',
        link: 'caie',
        subjects: ['Maths', 'Biology', 'Chemistry', 'Physics'],
        description:
          'Core and Extended tiers. Questions from Extended papers, sorted by syllabus topic, with markschemes.',
        topics: 'Cambridge',
      },
      {
        id: 2,
        chip: 'PEARSON EDEXCEL',
        title: 'Edexcel International GCSE',
        link: 'edexcel',
        subjects: ['Maths', 'Biology', 'Chemistry', 'Physics'],
        description:
          'Paper 1 and Paper 2 for every subject, Higher tier for Maths, sorted by specification topic.',
        topics: 'Edexcel',
      },
    ],
  }

  const IGCSE_SUBJECTS = [
    {
      id: 1,
      title: 'IGCSE Maths',
      caieLink: 'https://www.mentormatch.com/app/previous-year-question-papers/igcse/caie/maths',
      edxel: 'https://www.mentormatch.com/app/previous-year-question-papers/igcse/edexcel/maths',
      subjectIcon: 'π',
    },
    {
      id: 2,
      title: 'IGCSE Biology',
      caieLink: 'https://www.mentormatch.com/app/previous-year-question-papers/igcse/caie/biology',
      edxel: 'https://www.mentormatch.com/app/previous-year-question-papers/igcse/edexcel/biology',
      subjectIcon: 'Bi',
    },
    {
      id: 3,
      title: 'IGCSE Chemistry',
      caieLink:
        'https://www.mentormatch.com/app/previous-year-question-papers/igcse/caie/chemistry',
      edxel:
        'https://www.mentormatch.com/app/previous-year-question-papers/igcse/edexcel/chemistry',
      subjectIcon: 'Ch',
    },
    {
      id: 4,
      title: 'IGCSE Physics',
      caieLink: 'https://www.mentormatch.com/app/previous-year-question-papers/igcse/caie/physics',
      edxel: 'https://www.mentormatch.com/app/previous-year-question-papers/igcse/edexcel/physics',
      subjectIcon: 'Ph',
    },
  ]
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <NavBar whatsapp />
      <main className="w-full flex flex-col flex-1 overflow-x-clip">
        <TopicsHero data={mainPageHeader} />

        <div className="w-full py-12">
          <div className="w-full flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-4 2xl:px-4  px-4  text-white">
            <div className="flex flex-col mb-8">
              <h2 className="text-black text-[2rem] font-bold">Choose your exam board</h2>
              <p className="text-gray-400 text-[1rem] font-medium ">
                Both boards are covered for Maths, Biology, Chemistry and Physics.
              </p>
            </div>
            <div className="w-full flex  lg:flex-row flex-col gap-4  text-white">
              {IGCSE_SUB_DIVISION?.data?.map((ele, index) => (
                <Link
                  href={`/previous-year-question-papers/${splitPath}/${ele?.link}`}
                  className="w-full relative  lg:w-[50%] px-4 py-4  border text-black border-[#d9e2f4] rounded-2xl flex flex-col gap-2 items-start"
                  key={ele?.id}
                >
                  <p
                    className={`${ele.chip === 'PEARSON EDEXCEL' ? 'bg-(--primary)' : 'bg-(--green)'} text-white px-4 py-1 text-[0.7rem] rounded-4xl font-semibold tracking-[1px] `}
                  >
                    {ele.chip}
                  </p>
                  <h2 className="text-[1.5rem] m-0 font-bold">{ele?.title}</h2>

                  {/* <h2 className="mx-0 mb-0 mt-4 text-[1.5rem] font-bold mb-2">{ele?.subject}</h2> */}
                  <p className="text-[0.9rem] text-[#4a5268]">{ele?.description}</p>
                  <div className="flex gap-4 flex-wrap w-full ">
                    {ele?.subjects?.map((sub) => (
                      <p className="bg-[#d9e2f4] w-auto px-3 py-2 font-medium text-[0.8rem] mt-2 text-[var(--darkblue)] rounded">
                        {sub}
                      </p>
                    ))}
                  </div>

                  <p className="text-(--primary) font-semibold mt-8 ">
                    View {ele?.topics} subjects →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full py-12">
          <div className="w-full flex-col gap-4 lg:max-w-[80rem]  mx-auto lg:px-4 2xl:px-4  px-4  text-white">
            <div className="flex flex-col mb-8">
              <h2 className="text-black text-[2rem] font-bold">Jump straight to a subject</h2>
              <p className="text-gray-400 text-[1rem] font-medium ">
                Already know your board? Go straight to the topic list.
              </p>
            </div>
            <div className="w-full flex lg:flex-row flex-row gap-2 lg:gap-4 flex-wrap text-white  justify-between">
              {IGCSE_SUBJECTS?.map((ele, index) => (
                <div
                  className=" w-[48%] relative lg:w-[24%] px-4 py-4 border text-black border-[#d9e2f4] rounded-2xl flex flex-col gap-2 items-start"
                  key={ele?.id}
                >
                  <p
                    className={` bg-(--softyellow)  px-4 py-1 text-[0.9rem] rounded-4xl font-bold tracking-[1px] text-(--darkblue) `}
                  >
                    {ele.subjectIcon}
                  </p>
                  <h2 className="text-[4vw] lg:text-[1.5rem]  m-0 font-bold">{ele?.title}</h2>
                  <Link
                    href={ele?.caieLink}
                    className="mt-4 lg:mt-8 flex justify-between w-full bg-[#ecfaf4] p-2 rounded text-(--green) font-semibold"
                  >
                    Cambridge <span> ⟶</span>
                  </Link>
                  <Link
                    href={ele?.edxel}
                    className="flex justify-between w-full bg-[#f3f2fb] p-2 rounded text-(--primary) font-semibold"
                  >
                    Edexcel <span> ⟶</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <MMFooter />
    </div>
  )
}
