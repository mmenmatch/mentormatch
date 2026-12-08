const TopicsHero = ({ data = {} }) => {
  return (
    <div className="w-full py-8 lg:py-16 bg-[#006CFF]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="w-full gap-8 lg:gap-0 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 flex items-start flex-col text-white">
            <p className="bg-(--green) py-2 px-4 rounded-4xl text-white font-semibold tracking-[2px]">
              {data?.chip}
            </p>
            <h1 className=" text-[5vw] lg:text-[2.75rem] leading-[120%]">{data?.header}</h1>
            <p className="text-[4vw] lg:text-[1.25rem] font-semibold leading-[150%]">
              {data?.subheader}
            </p>
            <div className="flex gap-4 items-center justify-center">
              {data?.countData?.map((ele) => (
                <div className="flex flex-col items-center justify-center gap-6 mt-4 text-white">
                  <div>
                    <p className="text-[2rem] font-bold text-center leading-[150%]">{ele?.count}</p>
                    <p className="text-[1rem] font-semibold  text-center leading-[150%]">
                      {ele?.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {!data?.isCountsAvailable && (
              <div className="flex gap-6 mt-4">
                <div>
                  <p className="text-[2rem] font-bold leading-[150%]">{data?.questionCount}</p>
                  <p className="text-[1rem] font-semibold leading-[150%]">Questions</p>
                </div>
                <div>
                  <p className="text-[2rem] font-bold leading-[150%]">{data?.topic}</p>
                  <p className="text-[1rem] font-semibold leading-[150%]">Topics</p>
                </div>
                <div>
                  <p className="text-[2rem] font-bold leading-[150%]">{data?.paper}</p>
                  <p className="text-[1rem] font-semibold leading-[150%]">papers</p>
                </div>
              </div>
            )}
          </div>

          <div className="w-full md:w-1/2 flex items-center justify-center">
            <img
              src={data?.heroImage?.src ? data?.heroImage?.src : data?.heroImage}
              alt="Physics hero illustration"
              className={'w-[80%] h-auto object-contain'}
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopicsHero
