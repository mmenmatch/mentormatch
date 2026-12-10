import React from 'react'
import IbForm from '../IbForm/IbForm'
import Grating from '../../../../public/assets/Images/grating.png'
import Image from 'next/image'
export default function IbStaticHeroBanner() {
  const countsData = [
    { id: 1, name: 'hours of 1:1 sessions', count: '450K+' },
    {
      id: 2,
      name: 'Google rating',
      count: '',
      image: Grating,
    },
    { id: 3, name: 'Families trust us', count: '5,500+' },
  ]

  return (
    <div className="w-full bg-[linear-gradient(120deg,#006CFF_0%,#2A51FF_100%)] text-white">
      <div className="max-w-[80rem] mx-auto py-8 lg:py-16 flex px-4 lg:flex-row flex-col items-center gap-8">
        <div className="w-full lg:w-[50%] flex flex-col gap-2 lg:gap-4">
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
            className="text-[4vw] lg:text-[1rem] leading-[120%] flex flex-col gap-4 list-none pl-0
              [&>li]:flex
              [&>li]:items-center
              [&>li]:gap-3
              [&>li]:before:content-['']
              [&>li]:before:bg-[url('https://dev.mentormatch.com/green-tick-bullet.webp')]
              [&>li]:before:bg-contain
              [&>li]:before:bg-no-repeat
              [&>li]:before:bg-center
              [&>li]:before:w-4.5
              [&>li]:before:h-4.5
              [&>li]:before:shrink-0"
          >
            <li>Expert IB mentors, matched to your child&apos;s subject</li>
            <li>IB exam-focused practice and monthly mock tests</li>
            <li>Regular parent progress reports and PTMs</li>
          </ul>

          <div className="flex justify-center lg:justify-start gap-8 lg:gap-6 mt-4 w-full">
            {countsData.map((ele) => (
              <div className="flex flex-col  items-center text-center" key={ele.id}>
                <div className="h-[9vw] lg:h-12 flex items-center">
                  {ele.count ? (
                    <p className="text-[6vw] lg:text-[1.8rem] leading-none font-bold">
                      {ele.count}
                    </p>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <Image src={ele.image} alt={ele.name} className=" h-8 lg:h-10 w-auto" />
                  )}
                </div>
                <p className="text-[2.8vw] lg:text-[0.9rem]">{ele.name}</p>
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
