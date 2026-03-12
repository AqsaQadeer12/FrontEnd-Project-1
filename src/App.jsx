import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FeaturedProduct from "./Components/Shared/FeaturedProduct";
import Category from "./Components/Shared/Category";
import Review from "./Components/Review";
import Footer from "./Components/Shared/Footer";
import Shops from "./Components/Shops";
import CTA from "./Components/Shared/CTA";
import Contact from "./Components/Contact";
import About from "./Components/About";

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
              <FeaturedProduct />
              <Category />
              <Review />
            </>
          }
        />

        {/* Shop Page */}
        <Route path="/categories" element={<Category />} />
         <Route path="/new-arrivals" element={<Shops />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <CTA />
      <Footer />
    </BrowserRouter>
  );
}

export default App;