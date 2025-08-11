import React from "react";
import LoginRoutes from "./routes/LoginRoutes";
import { useCookies } from "react-cookie";
import DashboardRoute from "./routes/DashboardRoutes";

const App = () => {
  const [cookies] = useCookies(['token'])
  return cookies.token ? <DashboardRoute/> : <LoginRoutes/>
};

export default App;
