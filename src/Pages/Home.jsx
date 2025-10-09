import React from "react";

import Banner from "../Components/Banner";
import useAppData from "../Hooks/useAppData";
import AppCard from "../Components/AppCard";
import { Link } from "react-router";
import { ChevronsRight } from "lucide-react";
import LoadingSipnner from "../Components/LoadingSipnner";

const Home = () => {
  const { useData, loading } = useAppData();
  //   Loading Spinner
  if (loading) {
    return <LoadingSipnner />;
  }
  const featuredApp = useData.slice(0, 8);

  return (
    <div>
      <Banner></Banner>
      <div className="py-15">
        <h2 className="text-3xl font-bold text-center">Trending Apps</h2>
        <p className="text-[12px] text-gray-400 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mx-auto">
        {loading ? (
          <LoadingSipnner />
        ) : (
          featuredApp.map((data) => (
            <AppCard data={data} key={data.id}></AppCard>
          ))
        )}
      </div>
      <div className="text-right m-5">
        <Link
          to="/apps"
          className="btn btn-primary btn-wide text-center text-lg font-semibold"
        >
          All Apps <ChevronsRight />
        </Link>
      </div>
    </div>
  );
};

export default Home;
