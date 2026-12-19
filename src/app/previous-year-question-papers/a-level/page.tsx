'use client'
import NavBar from '@/app/components/NavBar/NavBar'
import TopicsHero from '@/app/components/TopicsHero/TopicsHero'
import { MMFooter } from '@/app/components/MMFooter/MMFooter'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { aLevelCurriculumCardData } from '../../../data/a-level'

// Totals worked out from the data file, so they stay in step with the question banks
const boards = Object.values(aLevelCurriculumCardData) as any[]
const allSubjects = boards.flatMap((b) => b?.subjectDetails ?? [])
const TOTAL_QUESTIONS = allSubjects.reduce((sum, s) => sum + (s?.totalQuestions ?? 0), 0)
const TOTAL_TOPICS = allSubjects.reduce((sum, s) => sum + (s?.totalTopics ?? 0), 0)
const TOTAL_SUBJECTS = new Set(allSubjects.map((s) => s?.slug)).size

export default function page() {
  const pathname = usePathname()
  const splitPath = pathname?.split('/')[2]
  const mainPageHeader = {
    chip: 'AS & A Level Past Papers',
    header: 'AS & A Level Past Paper Questions',
    subheader: 'Topic-wise exam questions with answers and markschemes for Cambridge and Edexcel',
    questionCount: TOTAL_QUESTIONS.toLocaleString('en-US'),
    topic: String(TOTAL_TOPICS),
    paper: String(boards.length),
    // TODO: replace with an A Level hero image once uploaded
    heroImage: 'https://dev.mentormatch.com/A%20Level%20subjects%20hero.webp',
    isCountsAvailable: true,
    countData: [
      { id: 1, count: TOTAL_QUESTIONS.toLocaleString('en-US'), name: 'Total Questions' },
      { id: 2, count: String(boards.length), name: 'Exam boards' },
      { id: 3, count: String(TOTAL_SUBJECTS), name: 'Subjects' },
    ],
  }

  const A_LEVEL_SUB_DIVISION = {
    data: [
      {
        id: 1,
        chip: 'CAMBRIDGE (CAIE)',
        title: 'Cambridge International AS & A Level',
        link: 'caie',
        subjects: ['Maths', 'Further Maths', 'Biology', 'Chemistry', 'Physics'],
        description:
          'AS and A Level papers for every subject, sorted by syllabus topic, with markschemes. Maths is split into Pure, Mechanics and Statistics.',
        topics: 'Cambridge',
      },
      {
        id: 2,
        chip: 'PEARSON EDEXCEL',
        title: 'Edexcel International AS & A Level',
        link: 'edexcel',
        subjects: ['Maths', 'Biology', 'Chemistry', 'Physics'],
        description:
          'AS and A Level units sorted by specification topic. Pure 1 for Maths, Units 1 to 6 for Biology and Physics, and Topics 1 to 20 for Chemistry.',
        topics: 'Edexcel',
      },
    ],
  }

  const BASE = 'https://www.mentormatch.com/app/previous-year-question-papers/a-level'

  // edxel is null where the Edexcel bank isn't available yet; the card hides that link
  const A_LEVEL_SUBJECTS = [
    {
      id: 1,
      title: 'A Level Maths',
      caieLink: `${BASE}/caie/maths`,
      edxel: `${BASE}/edexcel/maths`,
      subjectIcon: 'π',
    },
    {
      id: 2,
      title: 'A Level Further Maths',
      caieLink: `${BASE}/caie/further-maths`,
      edxel: null,
      subjectIcon: 'FM',
    },
    {
      id: 3,
      title: 'A Level Biology',
      caieLink: `${BASE}/caie/biology`,
      edxel: `${BASE}/edexcel/biology`,
      subjectIcon: 'Bi',
    },
    {
      id: 4,
      title: 'A Level Chemistry',
      caieLink: `${BASE}/caie/chemistry`,
      edxel: `${BASE}/edexcel/chemistry`,
      subjectIcon: 'Ch',
    },
    {
      id: 5,
      title: 'A Level Physics',
      caieLink: `${BASE}/caie/physics`,
      edxel: `${BASE}/edexcel/physics`,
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
                Cambridge covers Maths, Further Maths, Biology, Chemistry and Physics. Edexcel
                covers Maths, Biology, Chemistry and Physics.
              </p>
            </div>
            <div className="w-full flex  lg:flex-row flex-col gap-4  text-white">
              {A_LEVEL_SUB_DIVISION?.data?.map((ele) => (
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

                  <p className="text-[0.9rem] text-[#4a5268]">{ele?.description}</p>
                  <div className="flex gap-4 flex-wrap w-full ">
                    {ele?.subjects?.map((sub) => (
                      <p
                        key={sub}
                        className="bg-[#d9e2f4] w-auto px-3 py-2 font-medium text-[0.8rem] mt-2 text-[var(--darkblue)] rounded"
                      >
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
              {A_LEVEL_SUBJECTS?.map((ele) => (
                <div
                  className=" w-[48%] relative lg:w-[18.5%] px-4 py-4 border text-black border-[#d9e2f4] rounded-2xl flex flex-col gap-2 items-start"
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
                  {ele?.edxel && (
                    <Link
                      href={ele.edxel}
                      className="flex justify-between w-full bg-[#f3f2fb] p-2 rounded text-(--primary) font-semibold"
                    >
                      Edexcel <span> ⟶</span>
                    </Link>
                  )}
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
