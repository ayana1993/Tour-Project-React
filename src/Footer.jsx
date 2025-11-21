import React from "react";
import NavMenu from "./NavMenu";
import Icons from "./Icons";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cyan-950 text-white font-semibold flex flex-col items-center justify-center gap-6 py-8 px-4 mt-5">
      {/* Navigation */}
      <div className="w-full flex justify-center">
        <NavMenu />
      </div>

      {/* Icons */}
      <div className="w-full flex justify-center">
        <Icons />
      </div>

      {/* CopyRight */}
      <p className="text-xs sm:text-sm tracking-wider text-center px-4 leading-relaxed">
        CopyRight © BackRoads Travel Tours Company {year} All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;
