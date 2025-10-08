import React from "react";
import ErrorImg from "../assets/error-404.png";
import { Link } from "react-router";

const Error = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <figure>
        <img src={ErrorImg} alt="" />
      </figure>
      <h1 className="text-2xl md:text-5xl font-extrabold text-red-700">
        Page Not Found
      </h1>
      <Link
        to="/"
        className="btn btn-wide btn-success py-2 px-5 text-white font-bold my-5"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default Error;
