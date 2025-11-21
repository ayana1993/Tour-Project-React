import React from "react";
import FeaturedCard from "./FeaturedCard";
import Title from "./Title";

function Featured() {
  return (
    <div
      id="tours"
      className="flex flex-col items-center justify-center py-10 px-4"
    >
      <Title first="FEATURED" second="TOURS" />

      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          xl:grid-cols-4 
          gap-6 
          mt-8
        "
      >
        <FeaturedCard
          image="/Images/Feature1.jpg"
          title="Tibet Adventure"
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />

        <FeaturedCard
          image="/Images/Feature2.jpg"
          title="Explore Hong Kong"
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />

        <FeaturedCard
          image="/Images/Feature3.jpg"
          title="Kenya Highlights"
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />

        <FeaturedCard
          image="/Images/Feature4.jpg"
          title="Himalayan Beauty"
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
        />
      </div>
    </div>
  );
}

export default Featured;
