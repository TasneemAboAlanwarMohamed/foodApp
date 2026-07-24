import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Navbar from "../Navbar/Navbar";
import SidebarComponent from "../Sidebar/Sidebar";
import { useState } from "react";

export default function MasterLayout() {
  return (
    <>
   
        <div className="d-flex min-vh-100 ">
          <div>
            <SidebarComponent />
          </div>

          <div className="w-100 ms-2 mt-2 ">
            <Navbar />
            <Outlet />
          </div>
        </div>
     
    </>
  );
}
