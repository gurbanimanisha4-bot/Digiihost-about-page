import soulCard from "../assets/soulcard.png";
import scienceCard from "../assets/sciencecard.png";
import scaleCard from "../assets/scalecard.png";



const Philosophy = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-10 md:px-10 md:pb-14">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="mb-14 text-center text-[30px] font-bold text-[#2F3C3B]">
          The Brand Soul Philosophy.
        </h2>

        <div className="mt-10 flex justify-center items-start gap-3">
         <img
          src={soulCard}
          alt="Soul"
          className="w-[180px] object-contain"
         />

         <img
         src={scienceCard}
         alt="Science"
         className="w-[180px] object-contain  -translate-y-5"
         />

         <img
         src={scaleCard}
         alt="Scale"
         className="w-[180px] object-contain"
         />
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          Because every brand, just like every human, has a soul. When you find<br/>
          it, align with it, and express it with integrity - <span className="font-semibold text-[#052c27]">it creates movement </span> 
        </p>
      </div>
    </section>
  );
};

export default Philosophy;