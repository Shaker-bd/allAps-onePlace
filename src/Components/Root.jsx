import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router";

const Root = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar></Navbar>
      <div className="container flex-1 p-5">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
