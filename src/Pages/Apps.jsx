import React, { useEffect, useState } from "react";
import useAppData from "../Hooks/useAppData";
import AllAppCard from "./AllAppCard";

import ErrorLogo from "../assets/App-Error.png";
import LoadingSipnner from "../Components/LoadingSipnner";

const Apps = () => {
  const { useData, loading } = useAppData();
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  useEffect(() => {
    if (useData.length > 0) {
      setFilteredData(useData);
      const timeout = setTimeout(() => {
        setInitialLoading(false);
      }, 2000); // spinner for 2 seconds initially
      return () => clearTimeout(timeout);
    }
  }, [useData]);
  useEffect(() => {
    setSearchLoading(true);
    const timeout = setTimeout(() => {
      const searchText = search.trim().toLowerCase();
      const result = searchText
        ? useData.filter((product) =>
            product.title.toLowerCase().includes(searchText)
          )
        : useData;
      setFilteredData(result);
      setSearchLoading(false);
    }, 4000);
    return () => clearTimeout(timeout);
  }, [search, useData]);

  return (
    <div className="container my-10">
      <div className="flex justify-between items-center px-10 my-5">
        <h2 className="text-lg font-bold">
          All Apps{" "}
          <span className="text-[12px] text-gray-400">
            ({filteredData.length}) apps found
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
      {filteredData.length === 0 ? (
        <div className="flex flex-col justify-center items-center mt-10">
          <figure className="max-w-[300px] max-h-[300px]">
            <img src={ErrorLogo} alt="" />
          </figure>

          <p className="text-2xl text-blue-500 font-bold bg-amber-300 p-2 mt-5">
            Try to search with a{" "}
            <span className="text-red-600">different keyword.</span>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mx-auto">
          {/* Loading Spinner */}
          {searchLoading || initialLoading ? (
            <div className="flex justify-center items-center mt-20">
              <LoadingSipnner />
            </div>
          ) : (
            filteredData.map((data) => <AllAppCard data={data} key={data.id} />)
          )}
        </div>
      )}
    </div>
  );
};

export default Apps;
