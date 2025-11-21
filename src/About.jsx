import React from "react";
import Button from "./Button";
import Title from "./Title";

function About() {
  return (
    <div
      id="about"
      className="w-full flex flex-col px-6 md:px-10 py-12 items-center"
    >
      <Title first="ABOUT" second="US" />

      {/* Wrapper */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center justify-center mt-8">
        {/* IMAGE SECTION */}
        <div className="h-[300px] w-[300px] border-8 border-cyan-500">
          <img
            src="/Images/About.jpg"
            className="w-full h-full object-cover translate-x-4 translate-y-4"
          />
        </div>

        {/* TEXT SECTION */}
        <div className="flex flex-col gap-4 w-full lg:w-[60%] text-center lg:text-left px-2">
          <h3 className="font-extrabold tracking-wider text-black text-2xl">
            Explore The Difference
          </h3>

          <p className="text-gray leading-7">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s...
          </p>

          <div className="flex justify-center lg:justify-start">
            <Button title="Read More" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
