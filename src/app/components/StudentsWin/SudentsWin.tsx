'use client'
import { Navigation, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import Arrow from '../../../../public/assets/Images/arrow.png'
import Image from 'next/image'
import PAUL from '../../../../public/assets/Images/Paul.png'
import Yashwant from '../../../../public/assets/Images/Yaswanth.png'
import Karim from '../../../../public/assets/Images/Karim.png'

export const SudentsWin = () => {
  const STUDENT_DATA = [
    {
      name: 'Paul',
      subject: 'IB • Maths • Grade 9',
      img: PAUL,
      before: '3',
      after: '7',
      type: 'mark',
      tag: '+4 Grades',
      altText: "Rishi's grade improvement — maths tuition results at Mentor Match",
    },
    {
      name: 'Yashwant',
      subject: 'IBDP • ESS HL',
      img: Yashwant,
      before: '3',
      after: '6',
      type: 'grade',
      tag: '+3 Grades',
      altText: "Sloka's grade improvement — online math tuition results",
    },
    {
      name: 'Karim',
      subject: 'IB • Maths • Grade 9',
      img: Karim,
      before: '4',
      after: '7',
      type: 'percentage',
      tag: '+3 Grades',
      altText: "Aditya's grade improvement in a math class online",
    },
  ]

  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-360 mx-auto px-4 md:px-16 py-12 md:py-16">
        <div className="flex flex-col items-center  gap-2 justify-center mb-8 md:mb-8">
          <h2 className="text-center text-[6vw] m-0 lg:text-[2.5rem] font-bold text-[#0A1A4A]">
            Student Wins
          </h2>
          <p className="text-center text-[4vw] lg:text-[1.1rem]  text-[#45507A]">
            Recent results from Mentor Match IB students.
          </p>
        </div>

        {/* Swiper */}
        <div className="studentgrowth">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation
            spaceBetween={16}
            slidesPerView={1.1}
            autoplay={{
              delay: 3000, // 3 seconds per slide
              // disableOnInteraction: false, // keeps autoplaying after user swipes
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className=" py-4 md:py-8"
          >
            {STUDENT_DATA?.map((data, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col rounded-2xl min-h-[220px] shadow-[2px_2px_17.1px_0px_rgba(0,0,0,0.10)] p-4 bg-white">
                  {/* Student Info */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20">
                      <Image src={data?.img} alt={data?.name} />
                    </div>
                    <div>
                      <p className="text-xl md:text-[1.6rem] leading-none font-bold mb-2">
                        {data.name}
                      </p>

                      <p className="text-sm md:text-[1.1rem] font-medium text-gray-600">
                        {data.subject}
                      </p>
                    </div>
                  </div>

                  {/* Scores */}
                  <div className="flex gap-4 items-center text-[#3A4A6A]">
                    <div className="bg-pink-100 p-2 min-w-[120px] flex flex-col justify-center items-center rounded-2xl">
                      <p className="text-[2rem] md:text-[2.2rem] leading-none text-pink-900 font-bold">
                        {data.before}
                      </p>
                      <p className="text-sm mt-1 text-pink-900  font-bold">Before</p>
                    </div>

                    <div className="w-4 h-6 mt-2">
                      <Image src={Arrow} alt="arrow" className="w-full h-full object-contain" />
                    </div>

                    <div className="bg-green-100 p-2 min-w-[120px] flex flex-col justify-center items-center rounded-2xl">
                      <p className="text-[2rem] md:text-[2.2rem] leading-none font-bold text-green-700">
                        {data.after}

                        {/* <span className="ml-0.5 font-medium  text-base md:text-[1.25rem] text-green-700">
                          {data.type === 'mark' ? '/100' : data.type === 'grade' ? ' Grade' : ''}
                        </span> */}
                      </p>

                      <p className="text-sm mt-1 text-green-700 font-bold">After</p>
                    </div>
                  </div>

                  {/* Tag */}
                  <div className="mt-4">
                    <span className="inline-flex bg-[#2A51FF] rounded-full px-3 py-2">
                      <span className="text-white text-sm md:text-base font-medium">
                        {data.tag}
                      </span>
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
