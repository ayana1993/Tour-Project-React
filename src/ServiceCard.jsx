// import React from "react";
// import { FaTree } from "react-icons/fa";
// import { FaSocks } from "react-icons/fa6";

// function ServiceCard({ icon: Icon, text }) {
//   return (
//     // <div className="h-[50px] w-fit flex gap-1">
//     //   {/* <FaTree /> />
//     //   <FaSocks />
//     //   <FaWallet />*/}
//     //   <FaPiggyBank className="text-black text-5xl" />
//     //   <p>
//     //     Lorem Ipsum is simply dummy text of the printing and typesetting
//     //     industry. Lorem Ipsum has been the industry's standard dummy text ever
//     //     since the 1500s
//     //   </p>
//     // </div>

//     <div className=" shadow-md rounded-xl p-4 w-[300px] flex items-start gap-3">
//       <Icon className="text-cyan-700 text-4xl text-center" />

//       <p className="text-gray-700 text-sm leading-tight">{text}</p>
//     </div>
//   );
// }

// export default ServiceCard;

import React from "react";

function ServiceCard({ icon, text }) {
  return (
    <div className="shadow-md rounded-xl p-4 w-[300px] flex items-start gap-3">
      {icon}

      <p className="text-gray-700 text-sm leading-tight">{text}</p>
    </div>
  );
}

export default ServiceCard;
