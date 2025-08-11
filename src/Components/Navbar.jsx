import React from "react";
import { NavLink } from "react-router-dom";
import PageRouterLIst from "./RouteList"

const NavItems = ({ title, path, icons: Icon }) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `  flex items-center gap-3 hover:bg-[#2f2f2f] !pt-5 ${
          isActive
            ? "bg-[#060B26F0]  border-white text-[#54ff] !pt-5"
            : "border-l-4 border-[#A4A6B3]  text-[#A4A6B3] !pt-5"
        }`
      }
    >
      {Icon && <Icon className="w-5 h-5" />}
      <span className="text-sm font-medium ">{title}</span>
    </NavLink>
  );
};

export default NavItems;


