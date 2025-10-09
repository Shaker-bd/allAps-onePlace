import React from "react";
import Logo from "../assets/logo.png";

const LoadingSipnner = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <img
        className="animate-spin max-w-[300px] max-h-[300px]"
        src={Logo}
        alt=""
      />
    </div>
  );
};

export default LoadingSipnner;
