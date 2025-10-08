import React from "react";
import { useParams } from "react-router";
import useAppData from "../Hooks/useAppData";
import Icon from "../assets/icon-downloads.png";
import Rating from "../assets/icon-ratings.png";
import Like from "../assets/icon-review.png";

const AppDetails = () => {
  const { id } = useParams();

  const { useData } = useAppData();
  const desiredData = useData.find((d) => String(d.id) === id);
  if (!desiredData) {
    return <p className="text-center mt-10">Loading or App Not Found...</p>;
  }

  const {
    image,
    title,
    description,
    companyName,
    ratingAvg,
    downloads,
    reviews,
    size,
  } = desiredData;
  const downloadMilion = Number(downloads) / 1000000;
  const reviewMilion = Number(reviews) / 1000000;

  return (
    <div>
      <div className="flex gap-4 md:gap-20 p-5 md:p-10">
        <div>
          <figure className="w-[50px] h-[50px] md:w-[100px] md:h-[100px] lg:w-[200px] lg:h-[200px]">
            <img src={image} alt="" />
          </figure>
        </div>
        <div className="flex-1">
          <h1 className="text-xl md:text-5xl font:bold">{title}</h1>
          <p className="text-sm text-gray-500">
            Developed by: <span className="text-purple-600">{companyName}</span>
          </p>

          <div className="divider"></div>

          <div className="card-body">
            <div className="flex gap-5">
              <div>
                <img className="h-5 w-5" src={Icon} alt="" />
                <p className="text-sm">download</p>
                {downloadMilion}
                <span className="font-semibold">M</span>
              </div>
              <div>
                <img className="h-5 w-5" src={Rating} alt="" />
                <p className="text-sm">Average Rating</p>
                {ratingAvg}
              </div>
              <div>
                <img className="h-5 w-5" src={Like} alt="" />
                <p className="text-sm">Total Reviews</p>
                {reviewMilion}
                <span className="font-semibold">M</span>
              </div>
            </div>
          </div>
          <button className="btn btn-success btn-wide text-white">
            Install ({size}Mb)
          </button>
        </div>
      </div>
      <div className="divider py-2"></div>
      <div>
        <h3 className="text-xl font-bold">Description</h3>
        <p> {description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
