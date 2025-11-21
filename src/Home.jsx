import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Featured from "./Featured";
import Footer from "./Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Featured />
      <Footer />
    </div>
  );
}

export default Home;
