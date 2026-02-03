
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";

import PromoBanners from "./components/PromoBanners";
import PromoArea from "./components/Promoarea";
import BestSellers from "./components/BestSellers";
import ShopByCategory from "./components/ShopByCategory";
import PromoOffer from "./components/PromoOffer";
import Onsale from "./components/Onsale";
import PromoOffer2 from "./components/PromoOffer2";
import Brands from "./components/Brands";
import HelpCenterbanner from "./components/Helpcenterbanner";


import AllProducts from "./components/AllProducts/AllProducts";
import Computers from "./components/AllProducts/Computers";
import Tablets from "./components/AllProducts/Tablets";
import Audio from "./components/AllProducts/Audio";
import Mobile from "./components/AllProducts/Mobile";
import TvHomeCinema from "./components/AllProducts/TvHomeCinema";
import WearableTech from "./components/AllProducts/WearableTech";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <PromoBanners />
              <PromoArea />
              <BestSellers />
              <ShopByCategory />
              <PromoOffer />
              <Onsale />
              <PromoOffer2 />
              <Brands />
              <HelpCenterbanner />

            </>

          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/allproducts" element={<AllProducts />} />
        <Route path="/computers" element={<Computers />} />
        <Route path="/tablets" element={<Tablets />} />
        <Route path="/audio" element={<Audio />} />
        <Route path="/mobile" element={<Mobile />} />
        <Route path="/tvhomecinema" element={<TvHomeCinema />} />
        <Route path="/wearabletech" element={<WearableTech />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
