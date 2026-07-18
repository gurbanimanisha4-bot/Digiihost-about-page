import img1 from "../assets/Galimg1.png";
import img2 from "../assets/Galimg2.png";
import img3 from "../assets/Galimg3.png";
import img4 from "../assets/Galimg4.png";
import img5 from "../assets/Galimg5.png";

const images = [img1, img2, img3, img4, img5];

const Gallery = () => {
  return (
    <section className="w-full bg-white py-10 md:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">

        {/* Top Text */}
        <div className="mb-10 flex justify-center lg:mb-14">
          <p className="max-w-2xl text-center text-[18px] leading-8 text-[#434343] sm:text-[20px] lg:text-[22px]">
            What began as a small digital agency slowly evolved into
            <br className="hidden sm:block" />
            a place where we didn't just design websites or logos,
            <br className="hidden sm:block" />
            <span className="font-semibold">
              we understood people.
            </span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 lg:gap-5">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Gallery ${index + 1}`}
              className="
                h-[180px] w-[150px]
                rounded-md object-cover
                sm:h-[220px] sm:w-[180px]
                md:h-[240px] md:w-[190px]
                lg:h-[260px] lg:w-[200px]
              "
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center lg:mt-16">
          <p className="text-center text-[16px] leading-7 text-[#555] sm:text-[18px]">
            And somewhere along that path, the idea that defined everything
            <br className="hidden sm:block" />
            <span className="font-semibold">
              I do was born.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default Gallery;