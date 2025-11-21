import React from "react";
import Title from "./Title";
import ServiceCard from "./ServiceCard";
import { FaWallet } from "react-icons/fa";
import { FaTree } from "react-icons/fa";
import { FaSocks } from "react-icons/fa6";

function Services() {
  return (
    <div
      id="services"
      className="py-10 bg-blue-200 flex flex-col items-center justify-center"
    >
      <Title first="OUR" second="SERVICES" />

      <div
        className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-6 
        mt-6
      "
      >
        <ServiceCard
          icon={<FaWallet className="text-cyan-700 text-4xl" />}
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />
        <ServiceCard
          icon={<FaTree className="text-cyan-700 text-4xl" />}
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />
        <ServiceCard
          icon={<FaSocks className="text-cyan-700 text-4xl" />}
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />
      </div>
    </div>
  );
}

export default Services;
