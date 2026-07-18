const Journey = () => {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="w-full px-6 sm:px-8 lg:px-16 xl:px-20">
        <h2 className="max-w-3xl text-[28px] font-bold leading-tight text-[#3F474B] sm:text-[36px] lg:text-[36px]">
          My journey didn't start with a business plan.
          <br />
          It started with questions.
        </h2>
       
        <div className="w-full mt-8  border-t border-[#E5E5E5]" />

        <div className="mt-10 flex justify-start lg:mt-16 lg:justify-end">
          <div className="w-full max-w-md">
            <p className="text-[15px] leading-7 text-[#6B6B6B] sm:text-[16px]">
              Why do some brands connect deeply while others don't?
            </p>

            <p className="mt-6 text-[15px] leading-7 text-[#6B6B6B] sm:mt-8 sm:text-[16px]">
              Why do some founders feel aligned, while others burn out chasing
              trends?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;