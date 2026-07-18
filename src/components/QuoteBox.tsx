import QuoteBG from "../assets/Quoteboxbg.png";

const QuoteBox = () => {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div
          className="
            relative
            overflow-hidden
            rounded-xl
            border
            border-[#C59D2A]
            bg-cover
            bg-center
            h-[300px]
            sm:h-[380px]
            md:h-[450px]
            lg:h-[500px]
          "
          style={{ backgroundImage: `url(${QuoteBG})` }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">

            <p
              className="
                text-white
                leading-[1.5]
                text-[22px]
                sm:text-[28px]
                md:text-[32px]
                lg:text-[34px]
              "
              style={{ fontFamily: "cursive" }}
            >
              This Is Not My Story,
              <br />
              It's A Reminder,
              <br />
              That Every Founder's Story Can Have A Soul.
            </p>

            <p className="mt-5 text-[14px] font-medium text-[#D6B55B] sm:text-[15px] lg:text-[16px]">
              — Alkesh Gupta
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteBox;