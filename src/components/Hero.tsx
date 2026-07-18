import heroImage from "../assets/hero.png";
import logo from "../assets/logo.png";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Hero"
        className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-90"
      />

      <nav className="absolute left-1/2 top-4 z-20 flex w-[94%] max-w-[1400px] -translate-x-1/2 items-center justify-between rounded-full bg-[#06352F] px-4 py-3 sm:px-6 lg:px-8">
        <img
          src={logo}
          alt="Logo"
          className="h-8 w-auto sm:h-10"
        />
        <ul className="hidden items-center gap-8 text-sm font-medium text-white lg:flex">
          <li className="cursor-pointer transition hover:text-[#D6B55B]">
            Brand Soul
          </li>

          <li className="cursor-pointer transition hover:text-[#D6B55B]">
            Building For Bharat
          </li>

          <li className="cursor-pointer transition hover:text-[#D6B55B]">
            Learn with AG
          </li>
        </ul>
        <button className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-black transition hover:bg-[#D6B55B] sm:px-5 sm:text-sm lg:px-6 lg:py-2 lg:text-base">
          Work With Me
        </button>
      </nav>
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <h1 className="max-w-5xl font-bold leading-[1.15] text-white text-[34px] sm:text-[48px] md:text-[58px] lg:text-[60px]">
          Hi, I'm{" "}
          <span className="text-[#D6B55B]">
            Alkesh Gupta
          </span>{" "}
          — a Founder,
          <br />
          Creator, and Soul Alchemist.
        </h1>
      </div>
    </section>
  );
};

export default Hero;