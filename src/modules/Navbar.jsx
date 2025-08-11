// import React from "react";
// import { NavLink } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <div className="w-[25%] h-[100vh] overflow-y-auto bg-blue-950  ">
//       <div className="containers !items-center !justify-center m-auto mt-[10px] ml-[10px] mr-[10px] bg-[#060B26F0] rounded-[20px] ">
//         <a className="border-b-1 border-[#E0E1E228] pl-20 pb-[28px] gap-10 text-white items-center text-center" href="#">
//           VISION UI FREE
//         </a>
//         <div className="">
//           <nav>
//             <ul>
//             </ul>
//           </nav>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default Navbar;

import React from 'react';
import NavItems from '../Components/Navbar';
import  PageRouteList  from '../Components/RouteList'
import { NavLink } from 'react-router-dom';
import { AnyHelp } from '../assets/images';

const Navbar = () => {
  return (
    <div className='w-[25%] h-[100vh] bg-[#1A1F3700] overflow-y-auto ml-4 NavBarNeed '>
      <a href='/' className='flex items-center gap-2 p-4 !pb-10 !pt-5'>
        {/* <Logo className='w-6 h-6' /> */}
        <h1 className='text-lg font-semibold items-center text-center p-5 '>VISION UI FREE</h1>
      </a>
      {PageRouteList.map(item => <NavLink key={item.id} className={'text-white  pl-10 pt-2  flex flex-col'} to={item.path}> {item.title} </NavLink> )}
      <img className='mt-[180px] ml-5 ' src={AnyHelp} alt='Do you need any help ? :D'></img>
    </div>
  );
};

export default Navbar;





