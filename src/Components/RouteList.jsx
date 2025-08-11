// import { FacebookRegister } from "../assets/icons"
// import { DeshboardHome, Tablets, Billing, RTL, } from "../pages"
// import Tables from "../pages/Deshboard/Tables"

//  const PageRouterLIst  = [
//     {
//         id:1,
//         path:"/",
//         element:<DeshboardHome/>,
//         title:"Dashboard",
//         Icon:<FacebookRegister/>,
//         children:[],
//     },
//     {
//         id:2,
//         path:"/tablets",
//         element:<Tables/>,
//         title:"Tablets",
//         Icon:<FacebookRegister/>,
//         children:[]
//     },
//     {
//         id:3,
//         path:"/billing",
//         element:<Billing/>,
//         title:"Billing",
//         Icon:<FacebookRegister/>,
//         children:[]
//     },
//     {
//         id:4,
//         path:"/rtl",
//         element:<RTL/>,
//         title:"RTL",
//         children:[]
//     },
//     {
//         id:5,
//         path:"/profile",
//         element:<RTL/>,
//         title:"Profile",
//         children:[]
//     },
//     {
//         id:6,
//         path:"/Profile",
//         element:<RTL/>,
//         title:"Contacts",
//         children:[]
//     },
//     {
//         id:7,
//         path:"/signup",
//         element:<RTL/>,
//         title:"Sign Up",
//         children:[]
//     },
// ]
// export default PageRouterLIst

// src/Components/RouteList.js
import { FacebookRegister } from "../assets/icons";
import { DeshboardHome, Tablets, Billing, RTL } from "../pages";
import Tables from "../pages/Deshboard/Tables";

const PageRouteList = [
  {
    id: 1,
    path: "/",
    element: <DeshboardHome />,
    title: "Dashboard",
    Icon: FacebookRegister, // ✅ Pass the component itself
    children: [],
  },
  {
    id: 2,
    path: "/tablets",
    element: <Tables />,
    title: "Tablets",
    Icon: FacebookRegister,
    children: [],
  },
  {
    id: 3,
    path: "/billing",
    element: <Billing />,
    title: "Billing",
    Icon: FacebookRegister,
    children: [],
  },
  {
    id: 4,
    path: "/rtl",
    element: <RTL />,
    title: "RTL",
    Icon: FacebookRegister,
    children: [],
  },
  {
    id: 5,
    path: "/profile",
    element: <RTL />,
    title: "Profile",
    Icon: FacebookRegister,
    children: [],
  },
  {
    id: 6,
    path: "/contacts",
    element: <RTL />,
    title: "Contacts",
    Icon: FacebookRegister,
    children: [],
  },
  {
    id: 7,
    path: "/signup",
    element: <RTL />,
    title: "Sign Up",
    Icon: FacebookRegister,
    children: [],
  },
];

export default PageRouteList;

