import React from "react";
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStore } from "react-icons/fa";
import HeroPng from "../assets/hero.png";

const Banner = () => {
  return (
    <div>
      <div className="text-center">
        <h1 className="text-lg font-bold md:text-7xl">
          We Build <br /> <span className="text-[#632ee3]">Productive</span>{" "}
          Apps
        </h1>
        <p className="text-[#627382] my-5">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
      </div>
      <div className="flex gap-5 justify-center">
        <a
          className="btn font-bold"
          href="https://play.google.com"
          target="_blank"
        >
          <FaGooglePlay />
          Google play
        </a>
        <a
          className="btn font-bold"
          href="https://www.apple.com/app-store/"
          target="_blank"
        >
          <FaAppStore />
          App store
        </a>
      </div>
      <div className="flex justify-center mt-10">
        <figure>
          <img src={HeroPng} alt="" />
        </figure>
      </div>
      <div className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2]">
        <h1 className="md:text-4xl lg:text-6xl font-semibold text-white text-center py-10">
          Trusted by Millions, Built for You
        </h1>
        <div className="flex gap-5 md:gap-20 justify-center py-10">
          <div className="flex flex-col text-white">
            <p className="text-[12px] text-center">Total Downloads</p>
            <h1 className="md:text-6xl font-bold text-white text-center">
              2.6M
            </h1>
            <p className="text-[12px] text-center">21% more than last month</p>
          </div>
          <div className="flex flex-col text-white">
            <p className="text-[12px] text-center">Total Reviews</p>
            <h1 className="md:text-6xl font-bold text-white text-center">
              906K
            </h1>
            <p className="text-[12px] text-center">46% more than last month</p>
          </div>
          <div className="flex flex-col text-white">
            <p className="text-[12px] text-center">Active Apps</p>
            <h1 className="md:text-6xl font-bold text-white text-center">
              132+
            </h1>
            <p className="text-[12px] text-center">31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
