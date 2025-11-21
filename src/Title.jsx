import React from "react";

function Title({ first, second }) {
  return (
    <div>
      <h1 className="text-3xl font-extrabold my-5">
        {first} <span className="text-sky-500">{second}</span>
      </h1>
    </div>
  );
}

export default Title;
