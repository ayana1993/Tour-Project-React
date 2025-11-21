import React from "react";
import Button from "./Button";

function FeaturedCard({ image, title, description }) {
  return (
    <div className=" h- max-w-[350px] flex flex-col items-center align-center gap-2.5 p-5 w-fit rounded-md h-[420px] shadow-2xl hover:shadow">
      <img
        className="w-[300px] rounded-md object-cover h-[250px]"
        src={image}
      ></img>
      <p className="font-bold">{title}</p>
      <p>{description}</p>
      <Button title="Book Now" />
    </div>
  );
}

export default FeaturedCard;
