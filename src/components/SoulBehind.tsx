import SBphoto from "../assets/SBimg.png";

const SoulBehind = () => {
  return (
    <section className="relative w-full bg-[#0D1115] overflow-hidden">
      <img
        src={SBphoto}
        alt="The Soul Behind"
        className="block w-full h-auto object-cover"
      />
      <div className="absolute left-5 top-5 sm:left-8 sm:top-8 md:left-12 md:top-12 lg:left-16 lg:top-16">
        <h2 className="text-white font-bold leading-[1.1] text-[28px] sm:text-[36px] md:text-[48px] lg:text-[58px]">
          The Soul Behind
          <br />
          the Brand
        </h2>
      </div>
    </section>
  );
};

export default SoulBehind;