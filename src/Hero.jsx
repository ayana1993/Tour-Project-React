import React from "react";

function Hero() {
  return (
    <div
      id="home"
      className="relative min-h-screen bg-cover bg-center flex flex-col gap-4 items-center justify-center bg-no-repeat bg-[url('/public/Images/Hero.jpg')]"
    >
      <div className="absolute inset-0 bg-black opacity-55"></div>
      <h1 className="text-white text-4xl font-bold z-10">BACKROADS APP </h1>
      <p className="text-white font-semibold z-10">
        "The real voyage of discovery consists not in seeking new landscapes but
        in seeing with new eyes."
      </p>
      <button className="px-4 py-2 text-sky-400 font-semibold bg-white rounded-md hover:bg-transparent hover:text-white hover:border-2 hover:border-amber-50 z-10">
        Explore Tours
      </button>
    </div>
  );
}

export default Hero;
