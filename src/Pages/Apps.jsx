import React, { useState } from "react";
import useAppData from "../Hooks/useAppData";
import AllAppCard from "./AllAppCard";
import Icon from "../assets/icon-downloads.png";
import Rating from "../assets/icon-ratings.png";

const Apps = () => {
  const allData = useAppData();
  const { useData } = allData;
  const [search, setSearch] = useState("");
  const searchData = search.trim().toLowerCase();
  const searchProduct = searchData
    ? useData.filter((product) =>
        product.title.toLowerCase().includes(searchData)
      )
    : useData;
  // if (searchProduct.length === 0) {
  //   console.log("No app found");
  // }
  return (
    <div className="container my-10">
      <div className="flex justify-between items-center px-10 my-5">
        <h2 className="text-lg font-bold">
          All Apps{" "}
          <span className="text-[12px] text-gray-400">
            ({searchProduct.length}) apps found
          </span>
        </h2>
        <label className="input">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="search"
          />
        </label>
      </div>
      {searchProduct.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          <h3 className="text-xl md:text-2xl font-bold">No apps found 😢</h3>
          <p>Try searching with a different keyword.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto">
          {searchProduct.map((data) => (
            <AllAppCard data={data} key={data.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
