import React from "react";
import Icon from "../assets/icon-downloads.png";
import Rating from "../assets/icon-ratings.png";

const AppCard = ({ data }) => {
  const { title, downloads, image, ratingAvg } = data;
  return (
    <div className="card bg-base-100 shadow-sm p-5 m-3 hover:scale-110 transition ease-in-out">
      <figure className="h-48 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div className="flex justify-between">
          <button className="flex gap-1 items-center">
            <img className="h-3 w-3" src={Icon} alt="" />
            {downloads}
          </button>
          <button className="flex items-center gap-1 bg-amber-200 px-2 rounded-lg">
            <img className="h-3 w-3" src={Rating} alt="" />
            {ratingAvg}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
