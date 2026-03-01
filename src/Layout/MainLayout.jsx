import React from "react";
import Navbar from "../component/Navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "../component/Footer";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      <div className="min-h-[calc(100vh-335px)] py-6 mx-auto bg-black">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
