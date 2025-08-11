// import { useNavigate } from "react-router-dom";
// import { Heading, Input, Text } from "../../Components";
// import { useContext } from "react";
// import { Context } from "../../Context/GlobalContext";
// import { useCookies } from "react-cookie";

// const Login = () => {
//   const navigate = useNavigate()
//   const {registerData} = useContext(Context)
//   const [_cookies, setCookie, ] = useCookies(['token']);

//   function handleLogSubmit(e){
//     e.preventDefault()
//     const data = {
//       email: e.target.email.value,
//       password: e.target.password.value,
//     }
//     if(!registerData){
//       if(data.email == "ali@bk.ru" && "123" ){
//         setCookie("token" , data )
//         location.pathname = "/"
//       }
//     }
//     else{
//       if(data.registerData == registerData.email && data.registerData == registerData.password){
//         setCookie("token" , registerData )
//       }
//     }
//   }
  
//   return (
//     <div className="flex justify-between h-[100vh]">
//       <div className="Logo1  w-[50%] bg-red-500 flex flex-col items-center justify-center">
//         <Text
//           type={"p"}
//           title={"INSPIRED BY THE FUTURE:"}
//           classList={"!text-[20px] text-white  mb-[16px] "}
//         ></Text>
//         <Heading
//           classList={"text-white"}
//           type={"h2"}
//           title={"THE VISION UI DASHBOARD"}
//         ></Heading>
//       </div>
//       {/* Logo Right */}
//       <div className="Logo2 w-[50%] bg-blue-500 ">
//         <div className="flex flex-col items-center text-start justify-center ">
//           <div className="">
//             <div>
//               <Heading
//                 title={"Nice to see you!"}
//                 type={"h2"}
//                 classList={"text-white text-[30px] mt-[279px] text-start "}
//               ></Heading>
//               <Text
//                 type={"p"}
//                 title={"Enter your email and password to sign in"}
//                 classList={"!text-[14px] text-white  mb-[16px] text-start"}
//               ></Text>
//             </div>

//             <form onClick={handleLogSubmit} className="w-[350px] ">
//               <label>
//                 <Text classList="!mb-[14px] !pl-[4.5px] text-white" title="Email" type="span"
//                 />
//                 <Input type="email" name="username" placeholder="Enter your Email" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>

//               <label className="mt-[24px] block">
//                 <Text
//                   classList="!mb-[14px] !pl-[4.5px] text-white"
//                   title="Password"
//                   type="span"
//                 />
//                 <Input type="password" name="password" placeholder="Enter your Password" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>
//               <button type="submit" className="bg-[#0075FF] text-white w-full py-[15px] mt-5 font-bold text-[10px] rounded-[12px] cursor-pointer">
//                 Sign in
//               </button>
//               {/* <Text
//                 onClick={{} => navigate(./register) }
//                 title={"Don't have an account? Sign up"}
//                 type={"p"}
//                 classList={"mt-4 text-white pl-[40px]"}
//               ></Text> */}
//               {/* Muhammadali did this pj */}
//               {/* <Text onClick={() => navigate("/register")} type={"span"} classList={"!mt-4 !items-center !text-center flex text-white"} title={"Don't have an account?"} > <span className="text-white"> Sign up </span> </Text> */}
//               <span className="gap-5 !mt-4 !items-center !text-center flex text-white"> Don't have an account? <span className="text-white cursor-pointer" onClick={() => navigate("/register")}> Sign up</span> </span>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import { useNavigate } from "react-router-dom";
// import { Heading, Input, Text } from "../../Components";
// import { useContext } from "react";
// import { Context } from "../../Context/GlobalContext";
// import { useCookies } from "react-cookie";

// const Login = () => {
//   const navigate = useNavigate();
//   const { registerData } = useContext(Context);
//   const [_cookies, setCookie] = useCookies(["token"]);

//   function handleLogSubmit(e) {
//     e.preventDefault();

//     const data = {
//       email: e.target.email.value,
//       password: e.target.password.value,
//     };

//     // If no registered data, allow default static login
//     if (!registerData) {
//       if (data.email === "ali@bk.ru" && data.password === "123") {
//         setCookie("token", JSON.stringify(data), { path: "/" });
//         navigate("/");
//       } else {
//         alert("Invalid email or password");
//       }
//     } 
//     // If user is registered via Register form
//     else {
//       if (data.email === registerData.email && data.password === registerData.password) {
//         setCookie("token", JSON.stringify(registerData), { path: "/" });
//         navigate("/");
//       } else {
//         alert("Invalid email or password");
//       }
//     }
//   }

//   return (
//     <div className="flex justify-between h-[100vh]">
//       {/* Left side */}
//       <div className="Logo1 w-[50%] bg-red-500 flex flex-col items-center justify-center">
//         <Text
//           type="p"
//           title="INSPIRED BY THE FUTURE:"
//           classList="!text-[20px] text-white mb-[16px]"
//         />
//         <Heading
//           classList="text-white"
//           type="h2"
//           title="THE VISION UI DASHBOARD"
//         />
//       </div>

//       {/* Right side */}
//       <div className="Logo2 w-[50%] bg-blue-500">
//         <div className="flex flex-col items-center text-start justify-center">
//           <div>
//             <Heading
//               title="Nice to see you!"
//               type="h2"
//               classList="text-white text-[30px] mt-[279px] text-start"
//             />
//             <Text
//               type="p"
//               title="Enter your email and password to sign in"
//               classList="!text-[14px] text-white mb-[16px] text-start"
//             />

//             <form onSubmit={handleLogSubmit} className="w-[350px]">
//               <label>
//                 <Text
//                   classList="!mb-[14px] !pl-[4.5px] text-white"
//                   title="Email"
//                   type="span"
//                 />
//                 <Input
//                   type="email"
//                   name="email"
//                   placeholder="Enter your Email"
//                   classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>

//               <label className="mt-[24px] block">
//                 <Text
//                   classList="!mb-[14px] !pl-[4.5px] text-white"
//                   title="Password"
//                   type="span"
//                 />
//                 <Input
//                   type="password"
//                   name="password"
//                   placeholder="Enter your Password"
//                   classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>

//               <button
//                 type="submit"
//                 className="bg-[#0075FF] text-white w-full py-[15px] mt-5 font-bold text-[10px] rounded-[12px] cursor-pointer"
//               >
//                 Sign in
//               </button>

//               <span className="gap-5 !mt-4 !items-center !text-center flex text-white">
//                 Don't have an account?{" "}
//                 <span
//                   className="text-white cursor-pointer"
//                   onClick={() => navigate("/register")}
//                 >
//                   Sign up
//                 </span>
//               </span>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useNavigate } from "react-router-dom";
import { Heading, Input, LogoNavBar, Text } from "../../Components";
import { useContext } from "react";
import { Context } from "../../Context/GlobalContext";
import { useCookies } from "react-cookie";

const passwords = [
  { id: 1, email: "nurillo@bk.ru", password: "123" },
  { id: 2, email: "ulugbek@bk.ru", password: "123" },
  { id: 3, email: "shamsiddin@bk.ru", password: "123" },
  { id: 4, email: "mirzo@bk.ru", password: "123" },
  { id: 5, email: "sarvar@bk.ru", password: "123" },
  { id: 6, email: "ozodbek@bk.ru", password: "123" },
  { id: 7, email: "nigora@bk.ru", password: "123" },
  { id: 8, email: "laylo@bk.ru", password: "123" },
  { id: 9, email: "muslima@bk.ru", password: "123" },
  { id: 10, email: "dilnoza@bk.ru", password: "123" },
  { id: 11, email: "roziya@bk.ru", password: "123" },
  { id: 12, email: "hamroz@bk.ru", password: "123" },
  { id: 13, email: "ibrohim@bk.ru", password: "123" },
  { id: 14, email: "abduvohob@bk.ru", password: "123" },
  { id: 15, email: "abdulla@bk.ru", password: "123" },
  { id: 16, email: "muhammadali@bk.ru", password: "123" },
  { id: 17, email: "raxmatulloh@bk.ru", password: "123" }
];

const Login = () => {
  const navigate = useNavigate();
  const { registerData } = useContext(Context);
  const [_cookies, setCookie] = useCookies(["token"]);

  function handleLogSubmit(e) {
    e.preventDefault();

    const data = {
      email: e.target.email.value.trim(),
      password: e.target.password.value.trim(),
    };

    // Static default login
    if (data.email === "ali@bk.ru" && data.password === "123") {
      setCookie("token", JSON.stringify(data), { path: "/" });
      return navigate("/");
    }

    // Login from registered user via Register form
    if (registerData &&
        data.email === registerData.email &&
        data.password === registerData.password) {
      setCookie("token", JSON.stringify(registerData), { path: "/" });
      return navigate("/");
    }

    // Login from predefined list
    const foundUser = passwords.find(
      (user) => user.email === data.email && user.password === data.password
    );
    if (foundUser) {
      setCookie("token", JSON.stringify(foundUser), { path: "/" });
      return navigate("/");
    }

    // If nothing matches
    alert("Invalid email or password");
  }

  return (
    <div className="flex justify-between h-[100vh]">
      {/* Left side */}
      <div className="Logo1 w-[50%] bg-red-500 flex flex-col items-center justify-center">
        <Text
          type="p"
          title="INSPIRED BY THE FUTURE:"
          classList="!text-[20px] text-white mb-[16px]"
        />
        <Heading
          classList="text-white"
          type="h2"
          title="THE VISION UI DASHBOARD"
        />
      </div>

      {/* Right side */}
      <div className="Logo2 w-[50%] bg-blue-500 h-[100vh] overflow-x-auto ">
        <div className="flex flex-col items-center text-start justify-center">
          <div>
            <Heading
              title="Nice to see you!"
              type="h2"
              classList="text-white text-[30px] mt-[279px] text-start"
            />
            <Text
              type="p"
              title="Enter your email and password to sign in"
              classList="!text-[14px] text-white mb-[16px] text-start"
            />

            <form onSubmit={handleLogSubmit} className="w-[350px]">
              <label>
                <Text
                  classList="!mb-[14px] !pl-[4.5px] text-white"
                  title="Email"
                  type="span"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your Email"
                  classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
                />
              </label>

              <label className="mt-[24px] block">
                <Text
                  classList="!mb-[14px] !pl-[4.5px] text-white"
                  title="Password"
                  type="span"
                />
                <Input
                  type="password"
                  name="password"
                  placeholder="Enter your Password"
                  classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
                />
              </label>

              <button
                type="submit"
                className="bg-[#0075FF] text-white w-full py-[15px] mt-5 font-bold text-[10px] rounded-[12px] cursor-pointer"
              >
                Sign in
              </button>

              <span className="gap-5 !mt-4 !items-center !text-center flex text-white">
                Don't have an account?{" "}
                <span
                  className="text-white cursor-pointer"
                  onClick={() => navigate("/register")}>
                  Sign up
                </span>
              </span>
              <Text
              title="@ 2021, Made with ❤️ by Simmmple & Creative Tim for a better web"
              type="span"
              classList="mt-6 text-white"
            />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

