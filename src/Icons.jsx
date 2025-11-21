import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Icons() {
  return (
    <div>
      <div className="flex gap-6 text-2xl">
        <FaFacebook className="text-sky-500 cursor-pointer hover:text-blue-300" />
        <FaInstagram className="text-sky-500 cursor-pointer hover:text-pink-300" />
        <FaTwitter className="text-sky-500 cursor-pointer hover:text-sky-300" />
      </div>
    </div>
  );
}

export default Icons;
