import React from "react";

import Banner from "../Components/Banner";
import useAppData from "../Hooks/useAppData";
import AppCard from "../Components/AppCard";
import { NavLink } from "react-router";

const Home = () => {
  const allData = useAppData();
  const { useData } = allData;
  const featuredApp = useData.slice(0, 6);
  console.log(featuredApp);

  return (
    <div>
      <Banner></Banner>
      <div className="py-15">
        <h2 className="text-3xl font-bold text-center">Trending Apps</h2>
        <p className="text-[12px] text-gray-400 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto">
        {featuredApp.map((data) => (
          <AppCard data={data}></AppCard>
        ))}
      </div>
      <NavLink to="/apps" className="btn btn-primary text-center">
        All Apps
      </NavLink>
    </div>
  );
};

export default Home;
