// import { MessagesSvg, Person, SettingsSvg } from "../assets/icons";
// import { Text } from "../Components";

// const SiteBar = () => {
//   return (
//     <div className="pt-[25px]">
//       <div className="flex items-center text-center justify-between">
//         {/* Left Objects */}
//         <div className="flex gap-2">
//           <Text type={"p"} title={"pages"} classList={"text-grey-400"}></Text>
//           <Text
//             type={"span"}
//             title={"/ Dashboard"}
//             classList={"text-white"}
//           ></Text>
//         </div>
//         {/* Search input n other Obj */}
//         <div className="flex gap-3">
//           {/* Search input  */}
//           <div class="">
//             <input
//               placeholder="Search..."
//               class="input shadow-lg  border-gray-300 px-5 py-3 rounded-xl w-56 transition-all  outline-none"
//               name="search"
//               type="search"
//             />
//             <svg
//               class="size-6  top-3 right-3 text-gray-500"
//               stroke="currentColor"
//               stroke-width="1.5"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
//                 stroke-linejoin="round"
//                 stroke-linecap="round"
//               ></path>
//             </svg>
//           </div>
//           {/* Search input end */}
//           <div>
//             <Person/>
//             <Text type={"span"} title={"Sign out"} classList={"text-white cursor-pointer"}></Text>
//           </div>
//           <div className="flex gap-2">
//             <SettingsSvg/>
//             <MessagesSvg/>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default SiteBar;

import { MessagesSvg, Person, SettingsSvg } from "../assets/icons";
import { Text } from "../Components";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

const SiteBar = () => {
  const navigate = useNavigate();
  const [, , removeCookie] = useCookies(["token"]);

  function handleSignOut() {
    removeCookie("token", { path: "/" }); 
    navigate("/login"); 
  }

  return (
    <div className="pt-[25px]">
      <div className="flex items-center justify-between">
        {/* Left Objects */}
        <div className="flex gap-2">
          <Text type="p" title="pages" classList="text-grey-400" />
          <Text type="span" title="/ Dashboard" classList="text-white" />
        </div>

        {/* Search + Icons */}
        <div className="flex gap-3 items-center">
          {/* Search input */}
          <div className="relative">
            <input
              placeholder="Search..."
              className="shadow-lg border-gray-300 px-5 py-3 rounded-xl w-56 transition-all outline-none"
              name="search"
              type="search"
            />
            <svg
              className="size-6 absolute top-3 right-3 text-gray-500"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                strokeLinejoin="round"
                strokeLinecap="round"
              ></path>
            </svg>
          </div>

          {/* Sign Out */}
          <div className="flex items-center gap-1 cursor-pointer" onClick={handleSignOut}>
            <Person />
            <Text type="span" title="Sign out" classList="text-white" />
          </div>

          {/* Other icons */}
          <div className="flex gap-2">
            <SettingsSvg />
            <MessagesSvg />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteBar;
