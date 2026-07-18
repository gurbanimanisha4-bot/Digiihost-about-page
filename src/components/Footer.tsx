import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="w-full bg-[#171717] text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-14 sm:px-8 lg:flex-row lg:justify-between lg:px-16 lg:py-20">
        <div className="max-w-md">
          <h2 className="text-[30px] font-semibold leading-tight text-[#D6B55B] sm:text-[36px] lg:text-[40px]">
            Maybe it's time we build
            <br />
            something together.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-10 text-[14px] sm:grid-cols-3 sm:gap-14 sm:text-[15px]">

          <div className="flex flex-col gap-4">
            <a href="#about" className="transition hover:text-[#D6B55B]">
              About
            </a>
            <a href="#work" className="transition hover:text-[#D6B55B]">
              Work
            </a>
            <a href="#services" className="transition hover:text-[#D6B55B]">
              Services
            </a>
            <a href="#contact" className="transition hover:text-[#D6B55B]">
              Contact
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href="https://www.digihost.in/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              DiigiiHost
            </a>

            <a href="#quote" className="transition hover:text-[#D6B55B]">
              Quote Your Price
            </a>

            <a
              href="#bestratewebsites"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              Best Rate Websites
            </a>
          </div>

          <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              Instagram
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              Facebook
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              YouTube
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              LinkedIn
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#D6B55B]"
            >
              X
            </a>
          </div>
        </div>
      </div>


      {/* Bottom Section */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 py-6 sm:px-8 lg:flex-row lg:px-16">
        <img
          src={logo}
          alt="Alkesh Gupta"
          className="w-[140px] sm:w-[170px]"
        />

        <p className="text-center text-xs leading-6 text-gray-400 lg:text-right">
          Copyright © 2026 Alkesh Gupta. All Rights Reserved.
          <br className="sm:hidden" />
          <span className="ml-1 font-medium text-white">
            Powered By DIIGIIHOST
          </span>
        </p>

      </div>
    </footer>
  );
};

export default Footer;