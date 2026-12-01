'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

const TopicsCardSection = ({ data = {}, type }) => {
  const cardsData = data
  const pathname = usePathname()
  const splitPath = pathname?.split('/')[3]
  const path = pathname?.split('/')[2]
  console.log('path', path)

  return (
    <div className="py-8 lg:py-16 lg:px-2 px-4 bg-[#eff7ff]">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold"> Select a topic</h1>
        <div className="mt-8 flex gap-4 flex-wrap">
          {cardsData?.map((ele) => (
            <Link
              className="bg-white w-full lg:w-[32%] border  p-6 shadow rounded-2xl border-(--softblue)"
              href={`/previous-year-question-papers/${path}/${type}/${ele?.slug}`}
            >
              <div className="flex gap-2 items-center ">
                {' '}
                <span className="bg-(--primary) text-[1.1rem] font-bold w-[40px] h-[40px] text-center flex items-center justify-center  text-white rounded">
                  {ele?.id}
                </span>{' '}
                <div className="flex flex-col ">
                  <p className="text-[0.8rem] font-semibold text-gray-500">TOPIC {ele?.id}</p>
                  <p className="text-[1rem] font-semibold">{ele?.title}</p>
                </div>
              </div>
              <h3 className="text-[2rem] mt-8">
                {ele?.total}{' '}
                <span className="text-[0.9rem] font-medium text-gray-500">questions</span>
              </h3>
              <div className="w-full flex gap-4">
                {ele?.papers?.map((pap, ind) => (
                  <div className="bg-[#d9e2f4] w-[50%] px-3 py-2 font-bold text-[var(--darkblue)] rounded">
                    <p className="">{pap?.title}</p>
                    <p className="font-medium mt-2">{pap?.papercount} questions</p>
                  </div>
                ))}
              </div>
              <p className="text-(--primary) mt-8 font-semibold">View all questions →</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TopicsCardSection
