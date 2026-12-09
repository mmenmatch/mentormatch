import React from 'react'
import IbForm from '../IbForm/IbForm'

export default function IbStaticHeroBanner() {
  const countsData = [
    { id: 1, name: 'hours of 1:1 sessions', count: '200K+' },
    { id: 2, name: 'average Google rating', count: '4.9' },
    { id: 3, name: 'parents trust us', count: '5,500+' },
  ]
  return (
    <div className="w-full bg-[linear-gradient(120deg,#006CFF_0%,#2A51FF_100%)] text-white">
      <div className="max-w-[80rem] mx-auto py-8 lg:py-16 flex px-4 flex-col items-center gap-8">
        <div className="w-full lg:w-[50%] flex flex-col gap-2 lg:gap-4 ">
          <h1 className="text-[6vw] lg:text-[2.5rem] leading-[140%] font-bold">
            Aiming for{' '}
            <span className="bg-(--darkyellow) text-[6vw] lg:text-[2.25rem] text-black px-2 rounded-xl">
              40+ IB points
            </span>{' '}
            but losing marks in every mock?
          </h1>
          <p className="text-[4vw] lg:text-[1.2rem] leading-[150%] font-medium">
            The missing points are often exam technique. Mentor Match teaches your child the exam
            technique.
          </p>
          <ul
            className="text-[4vw] lg:text-[1rem] flex flex-col gap-4 list-none
  [&>li]:flex
  [&>li]:center
  [&>li]:gap-3
  [&>li]:before:content-['']
  [&>li]:before:bg-[url('https://dev.mentormatch.com/blue-tick.webp')]
  [&>li]:before:bg-contain
  [&>li]:before:bg-no-repeat
  [&>li]:before:bg-center
  [&>li]:before:w-4
  [&>li]:before:h-4
  [&>li]:before:shrink-0
   leading-[120%] pl-0"
          >
            {' '}
            <li>Expert IB mentors, matched to your child's subject</li>{' '}
            <li>IB exam-focused practice and monthly mock tests</li>{' '}
            <li>Regular parent progress reports and PTMs</li>
          </ul>

          <div className="flex justify-center gap-4 mt-4 w-full">
            {countsData?.map((ele) => (
              <div className="flex flex-col gap-4 items-center " key={ele.id}>
                <p className="text-[6vw] lg:text-[2rem] font-bold">{ele?.count}</p>
                <p className="text-[2.8vw] lg:text-[1.05rem] font-medium">{ele?.name}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-[50%] text-black">
          <IbForm />
        </div>
      </div>
    </div>
  )
}
