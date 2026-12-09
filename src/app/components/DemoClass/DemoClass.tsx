import React from 'react'

export default function DemoClass() {
  const IB_DATA = [
    {
      id: 1,
      title: 'A 55-minute 1-on-1 class',
      subtext: 'Your child works live with an IB mentor on the subject you chose.',
    },
    {
      id: 2,
      title: 'We find where the points go',
      subtext: 'AI-powered diagnostics identify the learning gaps behind the lost marks.',
    },
    {
      id: 3,
      title: 'You see the plan',
      subtext: 'You hear what your child needs to work on first, before you decide anything.',
    },
  ]
  return (
    <div className="w-full py-8 lg:py-16">
      <div className="max-w-[80rem] mx-auto flex flex-col gap-4">
        <div className="mb-4">
          <h2 className="text-center text-[5.25vw] m-0 lg:text-[2.5rem] font-bold text-[#0A1A4A] mb-1 lg:mb-4">
            What Happens in the Demo Class
          </h2>
          <p className="text-center text-[3.75vw] lg:text-[1.1rem]  text-[#45507A]">
            One session, built around your child's IB subject.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-center px-8 gap-8">
          <div className="w-full lg:w-[45%]  rounded-4xl ">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover rounded-2xl"
              poster="https://cdn.prod.website-files.com/645c85e0705da20f26b63b8e/6a6ddeb88b671930cd9b0407_ib-thumnail.png"
            >
              <source src="https://dev.mentormatch.com/IB-curicullum.mp4" type="video/mp4" />
            </video>
          </div>{' '}
          <div className="w-full lg:w-[28%]  flex flex-col gap-4">
            {IB_DATA?.map((ele) => (
              <div className="p-4 bg-[#F2F5FF] rounded-2xl flex flex-col gap-2" key={ele?.id}>
                <p className="font-bold text-[1.1rem] text-[#0A1A4A]">{ele?.title}</p>
                <p className=" text-[0.9rem] text-[#45507A]">{ele?.subtext}</p>{' '}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
