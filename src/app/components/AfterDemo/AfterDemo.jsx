import React from 'react'
import Image from 'next/image'
import AF1 from '../../../../public/assets/Images/AF1.png'
import AF2 from '../../../../public/assets/Images/AF2.png'
import AF3 from '../../../../public/assets/Images/AF3.png'
import AF4 from '../../../../public/assets/Images/AF4.png'

export default function AfterDemo() {
  const data = [
    {
      id: 1,
      name: 'Personalised 1:1 classes',
      subtext: 'Twice a week, with the same mentor.',
      img: AF1,
    },
    {
      id: 2,
      name: 'Expert IB Tutors',
      subtext: `Our teachers have a Master's and 5 years curriculum experience.`,
      img: AF2,
    },
    {
      id: 3,
      name: 'Monthly mock tests',
      subtext: 'IB exam-focused practice, so you see the marks move.',
      img: AF3,
    },
    {
      id: 4,
      name: 'Parent progress reports',
      subtext: 'Regular reports and parent-teacher meetings.',
      img: AF4,
    },
  ]
  return (
    <div className="w-full py-8 lg:py-16">
      <div className="max-w-[80rem] mx-auto px-4">
        <h2 className="text-center text-[5vw] lg:text-[2.5rem] m-0 font-bold text-[#0A1A4A] mb-1 lg:mb-4">
          If You Continue After The Demo
        </h2>
        <div className="flex lg:flex-row flex-col gap-4 mt-8">
          {data?.map((ele) => (
            <div className="w-full lg:w-[24%] border-2 border-[#E1E7F8] p-4 rounded-2xl flex flex-col gap-2">
              <Image src={ele.img} alt={ele?.name} width={40} />
              <p className="text-[#0A1A4A] font-bold text-[1.1rem]">{ele?.name}</p>
              <p className="text-[#45507A]  text-[0.9rem]">{ele?.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
