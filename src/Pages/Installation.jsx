import React, { useEffect, useState } from "react";
import Icon from "../assets/icon-downloads.png";
import Rating from "../assets/icon-ratings.png";
import { toast } from "react-toastify";

const Installation = () => {
  const [wishlist, setWishList] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("wishlist"));
    if (storedData) setWishList(storedData);
  }, []);
  if (wishlist.length === 0) {
    return (
      <h2 className="text-2xl font-bold text-center mt-5 md:mt-20">
        No Data Found
      </h2>
    );
  }
  const handleOrder = (() => {
    if (sortOrder === "ascending") {
      return [...wishlist].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "descending") {
      return [...wishlist].sort((a, b) => b.downloads - a.downloads);
    } else {
      return wishlist;
    }
  })();

  const handleRemove = (id) => {
    const existingData = JSON.parse(localStorage.getItem("wishlist"));
    let updatedList = [];
    updatedList = existingData.filter((p) => p.id !== id);

    setWishList(updatedList);
    localStorage.setItem("wishlist", JSON.stringify(updatedList));
    toast.warning("Removed App successfully!");
  };

  return (
    <div>
      <div className="flex justify-between items-center px-10 my-5">
        <h2 className="text-lg font-bold">
          Installed Apps{" "}
          <span className="text-[12px] text-gray-400">
            ({wishlist.length}) apps found
          </span>
        </h2>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-1 btn"
        >
          <option value="none">Sort by download</option>
          <option value="ascending">Low &gt; High</option>
          <option value="descending">High &gt; Low</option>
        </select>
      </div>
      <div>
        {handleOrder.map((p) => (
          <div className="card card-side bg-base-100 shadow-sm my-5 items-center">
            <figure className="p-3">
              <img
                src={p.image}
                alt=""
                className="h-[50px] w-[50px] md:h-[100px] md:w-[100px]"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{p.title}</h2>
              <div className="flex gap-2">
                <button className="flex gap-1 items-center bg-gray-300 px-1 rounded-lg">
                  <img className="h-3 w-3" src={Icon} alt="" />
                  {p.downloads / 1000000}
                  <span className="font-semibold">M</span>
                </button>
                <button className="flex items-center gap-1 bg-amber-200 px-2 rounded-lg">
                  <img className="h-3 w-3" src={Rating} alt="" />
                  {p.ratingAvg}
                </button>
              </div>
              <div className="card-actions justify-end">
                <button
                  onClick={() => handleRemove(p.id)}
                  className="btn btn-primary"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;
