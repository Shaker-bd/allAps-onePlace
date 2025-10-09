import React, { useState } from "react";
import { Link, useParams } from "react-router";
import useAppData from "../Hooks/useAppData";
import Icon from "../assets/icon-downloads.png";
import Rating from "../assets/icon-ratings.png";
import Like from "../assets/icon-review.png";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "react-toastify";

const AppDetails = () => {
  const { id } = useParams();

  const { useData } = useAppData();
  const desiredData = useData.find((d) => String(d.id) === id);
  const [isInstalled, setIsInstalled] = useState(false);
  if (!desiredData) {
    return (
      <div className="flex flex-col items-center">
        <h1 className="text-center text-2xl md:text-5xl font-bold mt-10">
          App Not Found
        </h1>
        <Link to="/" className="btn btn-primary text-white mt-5">
          Back to Home
        </Link>
      </div>
    );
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
    ratings,
  } = desiredData;

  const handleLocalStorege = () => {
    const existingData = JSON.parse(localStorage.getItem("wishlist"));
    let updatedList = [];
    if (existingData) {
      updatedList = [...existingData, desiredData];
    } else {
      updatedList.push(desiredData);
    }
    localStorage.setItem("wishlist", JSON.stringify(updatedList));

    toast.success("App installed successfully!");
    setIsInstalled(true);
  };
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
          <button
            onClick={() => handleLocalStorege()}
            disabled={isInstalled}
            className="btn btn-success btn-wide text-white"
          >
            {isInstalled ? "Installed" : `Install (${size}Mb)`}
          </button>
        </div>
      </div>
      <div className="divider"></div>
      <div className="w-[800px] h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            width={500}
            height={300}
            // data={ratings}
            data={[...ratings].sort((a, b) => b.count - a.count)} //for showing bigger data top. Data reverse.
            layout="vertical"
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="count"
              fill="#8884d8"
              activeBar={<Rectangle fill="pink" stroke="blue" />}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="divider w-full"></div>
      <div>
        <h3 className="text-xl font-bold">Description</h3>
        <p> {description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
