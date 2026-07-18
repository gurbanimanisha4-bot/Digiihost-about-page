import BrandsList from "./components/BrandList";
import BrandManifesto from "./components/BrandManisfesto";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import NextChapter from "./components/NextChapter";
import OfficeBanner from "./components/OfficeBanner";
import Philosophy from "./components/Philosophy";
import QuoteBox from "./components/QuoteBox";
import SoulBehind from "./components/SoulBehind";
import StrongerBrand from "./components/StrongerBrand";
import WhatPeopleSay from "./components/WhatPeopleSay";

function App(){
  return(
    <>
    <Hero/>
    <Journey/>
    <OfficeBanner/>
    <Gallery/>
    <Philosophy/>
    <StrongerBrand/>
    <BrandsList/>
    <SoulBehind/>
    <BrandManifesto/>
    <WhatPeopleSay/>
     <hr className="w-full border-0 border-t border-[#E5E5E5]" />
    <NextChapter/>
     <hr className="w-full border-0 border-t border-[#E5E5E5]" />
    <QuoteBox/>
    <Footer/>
    </>
  )
}
export default App;