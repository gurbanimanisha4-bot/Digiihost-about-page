import officeBanner from "../assets/officebanner.png";

const OfficeBanner = () => {
  return (
    <section className="w-full bg-white">
      <div className="w-full overflow-hidden">
        <img
          src={officeBanner}
          alt="Office Banner"
          className="block w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

export default OfficeBanner;