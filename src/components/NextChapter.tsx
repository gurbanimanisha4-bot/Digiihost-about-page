const NextChapter = () => {
  return (
    <section className="relative w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6">

        <h2 className="max-w-5xl text-center font-extrabold leading-[1.15] tracking-tight text-[#E9E9E9]
          text-[30px]
          sm:text-[38px]
          md:text-[46px]
          lg:text-[50px]">
          My Next Chapter Is About Building With People,
          <br />
          Not Just For Them.
        </h2>

        <div className="relative mt-16 sm:mt-24 lg:mt-36 flex flex-col items-center">
          <h2 className="max-w-5xl text-center font-extrabold leading-[1.15] tracking-tight text-[#E9E9E9]
            text-[30px]
            sm:text-[38px]
            md:text-[46px]
            lg:text-[50px]">
            Through The Bharat Building Mission,
            <br />
            I'm Creating A Community Of Founders
            <br />
            From Every Corner Of India – Tier 2, Tier 3,
            <br />
            And Beyond
          </h2>

          {/* Join Mission Button */}
          <div
            className="
              mt-8
              lg:mt-0
              lg:absolute
              lg:right-[-90px]
              lg:top-1/2
              lg:-translate-y-1/2
            "
          >
            <div
              className="
                flex
                h-14
                w-14
                sm:h-16
                sm:w-16
                items-center
                justify-center
                rounded-full
                bg-[#111]
                text-center
                text-[9px]
                sm:text-[10px]
                font-semibold
                leading-tight
                text-white
                shadow-lg
              "
            >
              Join
              <br />
              Mission
            </div>
          </div>

        </div>
        
        <h2 className="mt-16 sm:mt-24 lg:mt-36 max-w-5xl text-center font-extrabold leading-[1.15] tracking-tight text-[#E9E9E9]
          text-[30px]
          sm:text-[38px]
          md:text-[46px]
          lg:text-[50px]">
          Who Want To Grow With Purpose, Not Pressure.
          <br />
          Because Someday, When Someone Says
          <br />
          "Bharat Is Rising,"
          <br />
          I Want To Know
          <br />
          We Helped Build That Rise, With Soul.
        </h2>

      </div>
    </section>
  );
};

export default NextChapter;