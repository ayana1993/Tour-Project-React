// import React from "react";
// import NavMenu from "./NavMenu";
// import Icons from "./Icons";
// import { GiHamburgerMenu } from "react-icons/gi";

// function Navbar() {
//   return (
//     <div className="w-full ">
//       <nav className=" sticky top-0 px-8 py-4 bg-white text-black shadow-2xl flex justify-around items-center">
//         <h1 className="text-2xl font-extrabold w-full">
//           BACK<span className="text-sky-500">ROADS</span>
//         </h1>
//         <div className="md:flex gap-10 justify-between items-center hidden w-full">
//           <NavMenu />
//           <Icons />
//         </div>
//         <div className="md:hidden  text-2xl">
//           <GiHamburgerMenu />
//         </div>
//       </nav>
//     </div>
//   );
// }

// export default Navbar;

import React from "react";
import NavMenu from "./NavMenu";
import Icons from "./Icons";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
  return (
    <div className="w-full">
      <nav className="sticky top-0 px-8 py-4 bg-white text-black shadow-2xl flex justify-between items-center">
        {/* LOGO */}
        <h1 className="text-2xl font-extrabold">
          BACK<span className="text-sky-500">ROADS</span>
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-10 items-center">
          <NavMenu />
          <Icons />
        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden text-3xl">
          <GiHamburgerMenu />
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
