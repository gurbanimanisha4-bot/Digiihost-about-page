import cubeImg from "../assets/Cube.png";
import founderImg from "../assets/Founder.png";
import office from "../assets/Office.png";

const Manifesto = () => {
  return (
    <section className="w-full bg-[#06352F] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 className="mb-12 text-center text-[24px] font-semibold text-white sm:text-[28px] lg:mb-20 lg:text-[32px]">
          The Brand Soul Manifesto
        </h2>

        {/*Row 1*/}
        <div className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[45%_55%]">

          <div className="flex justify-center">
            <img
              src={cubeImg}
              alt=""
              className="h-[220px] w-[200px] rounded-md object-cover sm:h-[260px] sm:w-[240px] lg:h-[240px] lg:w-[220px]"
            />
          </div>

          <div className="text-center font-black leading-[1.05] text-[#8A938F] lg:text-left">

            <p className="text-[28px] sm:text-[34px] lg:translate-x-24 lg:text-[40px]">
              A BRAND
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-20 lg:text-[40px]">
              is
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-16 lg:text-[40px]">
              not a logo.
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-12 lg:text-[40px]">
              It's a living system
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-8 lg:text-[40px]">
              of emotion
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-4 lg:text-[40px]">
              and intention.
            </p>

          </div>
        </div>

        {/*Row 2*/}
        <div className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-2">

          <div className="flex justify-center lg:hidden">
            <img
              src={founderImg}
              alt=""
              className="h-[220px] w-[200px] rounded-md object-cover sm:h-[260px] sm:w-[240px]"
            />
          </div>

          <div className="text-center font-black leading-[1.05] text-[#8A938F] lg:text-left">

            <p className="text-[28px] sm:text-[34px] lg:translate-x-4 lg:text-[40px]">
              A FOUNDER Is
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-8 lg:text-[40px]">
              Not A Title.
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-12 lg:text-[40px]">
              It's The Discipline
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-16 lg:text-[40px]">
              To Build
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-20 lg:text-[40px]">
              What Others Only
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-24 lg:text-[40px]">
              Imagine.
            </p>

          </div>
          <div className="hidden justify-center lg:flex">
            <img
              src={founderImg}
              alt=""
              className="h-[240px] w-[220px] rounded-md object-cover"
            />
          </div>

        </div>

        {/*Row 3 */}
        <div className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-2">

          <div className="flex justify-center">
            <img
              src={office}
              alt=""
              className="h-[220px] w-[200px] rounded-md object-cover sm:h-[260px] sm:w-[240px] lg:h-[240px] lg:w-[220px]"
            />
          </div>

          <div className="text-center font-black leading-[1.05] text-[#8A938F] lg:text-left">

            <p className="text-[28px] sm:text-[34px] lg:translate-x-28 lg:text-[40px]">
              And BUSINESS
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-24 lg:text-[40px]">
              Is
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-20 lg:text-[40px]">
              Not About The Market
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-16 lg:text-[40px]">
              It's About
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-12 lg:text-[40px]">
              The Value
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-8 lg:text-[40px]">
              You Choose To Create,
            </p>

            <p className="text-[28px] sm:text-[34px] lg:translate-x-4 lg:text-[40px]">
              Consistently
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Manifesto;