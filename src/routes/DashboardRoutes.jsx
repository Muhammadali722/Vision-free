import { Route, Routes } from "react-router-dom";
import { Billing,  DeshboardHome, RTL, Tablets } from "../pages";
import Navbar from "../modules/Navbar";

const DashboardRoute = () => {
  return (
    <div className="flex justify-between BigFamily">
      <Navbar />
      <div className="w-[75%] h-[100hv] overflow-y-auto ">
        <Routes>
          <Route path="/" element={<DeshboardHome />} />
          <Route path="/tablets" element={<Tablets />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/rtl" element={<RTL />} />
        </Routes>
      </div>
    </div>
  );
};

export default DashboardRoute;
