import React from "react";

function Button({ title }) {
  return (
    <div>
      <button className="px-4 py-2 rounded-md bg-sky-400 w-fit text-white hover:border-2 hover:border-cyan-500 hover:bg-white hover:text-black">
        {title}
      </button>
    </div>
  );
}

export default Button;
