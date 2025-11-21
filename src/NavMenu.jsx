import React from "react";

function NavMenu() {
  return (
    <div className="flex md:flex-row flex-col gap-6 font-semibold text-lg">
      <a href="#home" className="hover:text-sky-500">
        Home
      </a>
      <a href="#about" className="hover:text-sky-500">
        About
      </a>
      <a href="#services" className="hover:text-sky-500">
        Services
      </a>
      <a href="#tours" className="hover:text-sky-500">
        Tours
      </a>
    </div>
  );
}

export default NavMenu;
