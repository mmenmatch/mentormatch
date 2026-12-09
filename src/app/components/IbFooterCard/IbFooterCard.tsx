'use client'
import TutorStudentImage from '../../../../public/assets/Images/tutorStudentImage.png'
import Image from 'next/image'
export default function IbFooterCard() {
  return (
    <div className="w-full py-8 lg:py-12 px-4">
      <div className="max-w-[40rem] mx-auto  rounded-3xl bg-[#1E55F0] flex flex-col lg:flex-row">
        <div className="w-full lg:w-[50%] p-4 text-white">
          <h3 className="text-[6vw] lg:text-[1.8rem] leading-[130%]">
            Find the missing IB points before finals
          </h3>
          <p className="text-[4vw] lg:text-[0.95rem]">
            One free 55-minute class. No payment details needed.
          </p>
          <button
            type="submit"
            onClick={() => {
              document.getElementById('cta')?.scrollIntoView({
                behavior: 'smooth',
              })
            }}
            className=" mt-8 w-full md:min-w-2.5 min-w-10 md:text-[1rem] text-[0.8rem] md:py-3 md:px-4 py-2 px-2 bg-[#FFF116] text-black border-2 border-black rounded-xl font-semibold shadow-[4px_4px_0px_black] active:shadow-[2px_2px_0px_black] active:translate-y-0.75
            "
          >
            Book A Free Trial Class
          </button>
        </div>
        <div className="w-full lg:w-[50%] px-4">
          <Image src={TutorStudentImage} alt="TutorStudentImage" />
        </div>
      </div>
    </div>
  )
}
