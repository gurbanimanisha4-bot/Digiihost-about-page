import Blimg from "../assets/BLimg.png";

const brands = [
  {
    name: "DiigiiHost",
    tagline: "Making Digital Affordable And Human For Small Businesses.",
  },
  {
    name: "Best Rate Websites",
    tagline: "Making Digital Affordable And Human For Small Businesses.",
  },
  {
    name: "Anuved",
    tagline: "Rediscovering Purity Through Devotion.",
  },
  {
    name: "Soupherb",
    tagline: "Reimagining Wellness With Purpose.",
  },
  {
    name: "NM Fest",
    tagline: "Giving A City Its Symbol, Its Pride, And Its Global Identity.",
  },
  {
    name: "Combo Jumbo & COJ",
    tagline:
      "Transforming Restaurants Into Communities Built On Togetherness.",
  },
  {
    name: "Learn & Achieve",
    tagline:
      "Turning Fragmented Learning Into A Nationwide Education Ecosystem.",
  },
  {
    name: "Akirhs",
    tagline:
      "Where Deep Tech Finds Its Voice, And Engineering Becomes A Clear Narrative.",
  },
  {
    name: "NAFSCOB",
    tagline:
      "Where Deep Tech Finds Its Voice, And Engineering Becomes A Clear Narrative.",
  },
  {
    name: "HEFT",
    tagline:
      "Transforming Heavy-Lifting Certification Into A 3-Day Intelligent, Automated System.",
  },
  {
    name: "World Flair",
    tagline:
      "Unifying Global Sports Procurement Into One Smart, Consolidated Engine.",
  },
  {
    name: "Dr. Gaikwad",
    tagline: "Proof That Science, Design, And Soul Can Coexist.",
  },
  {
    name: "Loma Dental",
    tagline: "Proof That Science, Design, And Soul Can Coexist.",
  },
];

const BrandsList = () => {
  return (
    <section className="w-full bg-white">
      {brands.map((brand, index) => (
        <div
          key={brand.name}
          className="
            grid grid-cols-1
            md:grid-cols-2
            border-b border-[#D9D9D9]
            min-h-[140px]
          "
        >
          <div className="flex items-center justify-center py-6 md:py-0">
            {index === 0 && (
              <img
                src={Blimg}
                alt={brand.name}
                className="
                  w-[180px]
                  sm:w-[220px]
                  md:w-[230px]
                  lg:w-[260px]
                  rounded-md
                  object-cover
                "
              />
            )}
          </div>

          <div className="flex flex-col justify-center px-6 py-6 md:px-8 lg:px-12">
            <h3
              className="
                text-[#35514B]
                font-extrabold
                uppercase
                leading-none
                text-[24px]
                sm:text-[28px]
                md:text-[32px]
                lg:text-[38px]
              "
            >
              {brand.name}
            </h3>

            <p
              className="
                mt-3
                max-w-[520px]
                text-[#8B8B8B]
                leading-6
                text-[14px]
                sm:text-[15px]
                lg:text-[16px]
              "
            >
              {brand.tagline}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default BrandsList;