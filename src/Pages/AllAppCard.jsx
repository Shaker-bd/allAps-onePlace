import React from "react";
import Icon from "../assets/icon-downloads.png";
import Rating from "../assets/icon-ratings.png";
import { Link } from "react-router";

const AllAppCard = ({ data }) => {
  const { title, downloads, image, ratingAvg, id } = data;
  const downloadMilion = Number(downloads) / 1000000;

  return (
    <Link
      to={`/apps/${id}`}
      className="card bg-base-100 shadow-sm p-5 m-3 hover:scale-110 transition ease-in-out flex flex-col justify-between"
    >
      <figure className="overflow-hidden">
        <img className="w-full h-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div className="flex justify-between">
          <button className="flex gap-1 items-center bg-gray-300 px-1 rounded-lg">
            <img className="h-3 w-3" src={Icon} alt="" />
            {downloadMilion}
            <span className="font-semibold">M</span>
          </button>
          <button className="flex items-center gap-1 bg-amber-200 px-2 rounded-lg">
            <img className="h-3 w-3" src={Rating} alt="" />
            {ratingAvg}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default AllAppCard;
