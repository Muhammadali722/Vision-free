// import { useNavigate } from "react-router-dom";
// import { Heading, Input, Text } from "../../Components";
// import { useContext  } from "react"
// import { Context } from "../../Context/GlobalContext";


// const Register = () => {
//   const navigate = useNavigate()
//   const {registerData, setRegisterData} = useContext(Context)
//   function handleRegSubmit(e){
//     e.preventDefault()
//     const data = {
//       Fullname:e.target.Fullname.value,
//       email:e.target.email.value,
//       password:e.target.Password.value,
//     }
//     console.log(data);
    
//   } 

//   return (
//     <div className="flex justify-between h-[700px]  !w-full ">
//       <div className="Logo1 w-[50%] bg-red-500 flex flex-col items-center justify-center">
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
//       <div className="Logo2 w-[50%]  ">
//         <div className="flex flex-col items-center justify-center m-auto mt-[150px] ">
//           <div className="justify-center flex flex-col items-center">
//             <div className="justify-center flex flex-col items-center ">
//               <Heading
//                 title={"Welcome!"}
//                 type={"h2"}
//                 classList={"text-white text-[30px]  font-extrabold "}
//               ></Heading>
//               <Text
//                 type={"p"}
//                 title={"Use these awesome forms to login or create new account in your project for free."}
//                 classList={"!text-[14px]  text-white  mb-[16px] "}
//               ></Text>
//             </div>
            
//             <form onClick={handleRegSubmit} className="w-[350px] items-center justify-center ">
//               <label className="!mb-[15px]">
//                 <Text
//                   classList="!mb-[15px] !pl-[4.5px] text-white"
//                   title="Name"
//                   type="span"
//                 />
//                 <Input
//                   type="text"
//                   name="Fullname"
//                   placeholder="Your full name "
//                   classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>
//               <label>
//                 <Text classList="!mb-[14px] !pl-[4.5px] text-white" title="Email" type="span"
//                 />
//                 <Input type="email" name="email" placeholder="Enter your Email" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>

//               <label className="mt-[24px] block">
//                 <Text classList="!mb-[14px] !pl-[4.5px] text-white" title="Password" type="span"
//                 />
//                 <Input type="password" name="password" placeholder="Enter your Password" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//                 />
//               </label>
//               <button type="submit" className="bg-[#0075FF] text-white w-full py-[15px] mt-5 font-bold text-[15px] rounded-[12px] cursor-pointer"
//               >
//                 Sign up
//               </button>
//               {/* <Text
//                 title={"if you have an acc just Sign up"}
//                 type={"p"}
//                 classList={"mt-4 text-white pl-[40px]"}
//               ></Text> */}
//               <span className="gap-15 mb-5 !pt-4 !items-center !text-center flex text-white "> if you have an acc just <span className="text-white cursor-pointer" onClick={() => navigate("/login")}> Sign in</span> </span>
//               <Text
//                 title={
//                   "@ 2021, Made with ❤️ by Simmmple & Creative Tim for a better web"
//                 }
//                 type={"span"}
//                 classList={"pt-4 text-white"}
//               ></Text>
//               <div>
//                 <Text> </Text>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;


import { useNavigate } from "react-router-dom";
import { Heading, Input, Text } from "../../Components";
import { useContext } from "react";
import { Context } from "../../Context/GlobalContext";
import { AppleRegister, FacebookRegister, GoogleRegister } from "../../assets/icons";

const Register = () => {
  const navigate = useNavigate();
  const { setRegisterData } = useContext(Context);

  function handleRegSubmit(e) {
    e.preventDefault();
    const data = {
      Fullname: e.target.Fullname.value,
      email: e.target.email.value,
      password: e.target.password.value, 
    };
    setRegisterData(data); 
    navigate("/login")
  }

  return (
    <div className="flex justify-between  !w-full">
      {/* Left side */}
      <div className="Logo1 w-[50%] bg-red-500 flex flex-col items-center justify-center">
        <Text
          type="p"
          title="INSPIRED BY THE FUTURE:"
          classList="!text-[20px] text-white  mb-[16px]"
        />
        <Heading
          classList="text-white"
          type="h2"
          title="THE VISION UI DASHBOARD"
        />
      </div>

      {/* Right side */}
      <div className="Logo2 w-[50%] h-[100vh] overflow-x-auto">
        <div className="flex flex-col items-center justify-center m-auto mt-[150px]">
          <Heading title="Welcome!" type="h2" classList="text-white text-[30px] font-extrabold"
          />
          <Text type="p" title="Use these awesome forms to login or create new account in your project for free." classList="!text-[14px] text-white mb-[16px]"/>
          <div className="flex gap-3">
            <img className="cursor-pointer" src={AppleRegister} alt="Registration Picture" ></img>
            <img className="cursor-pointer" src={FacebookRegister} alt="Registration Picture" ></img>
            <img className="cursor-pointer" src={GoogleRegister} alt="Registration Picture" ></img>

          </div>
          <form onSubmit={handleRegSubmit} className="w-[350px] items-center justify-center">
            <label className="!mb-[15px] block">
              <Text classList="!mb-[15px] !pl-[4.5px] text-white" title="Name" type="span"/>
              <Input type="text" name="Fullname" placeholder="write your full name" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
              />
            </label>

            <label className="block mt-[15px]">
              <Text classList="!mb-[14px] !pl-[4.5px] text-white" title="Email" type="span"/>
              <Input type="email" name="email" placeholder="Enter your new Email" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"/>
            </label>
            <label className="mt-[24px] block">
              <Text classList="!mb-[14px] !pl-[4.5px] text-white" title="Password" type="span"
              />
              <Input type="password" name="password" placeholder="Enter your new Password" classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
              />
            </label>

            <button
              type="submit"
              className="bg-[#0075FF] text-white w-full py-[15px] mt-5 font-bold text-[15px] rounded-[12px] cursor-pointer"
            >
              Sign up
            </button>

            <span className="gap-15 mb-5 !pt-4 !items-center !text-center flex text-white">
              if you have an acc just{" "}
              <span
                className="text-white cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Sign in
              </span>
            </span>

            <Text
              title="@ 2021, Made with ❤️ by Simmmple & Creative Tim for a better web"
              type="span"
              classList="pt-4 text-white"
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;


// import { useNavigate } from "react-router-dom";
// import { Heading, Input, Text } from "../../Components";
// import { useContext } from "react";
// import { Context } from "../../Context/GlobalContext";

// const Register = () => {
//   const navigate = useNavigate();
//   const { registerData, setRegisterData } = useContext(Context);

//   function handleRegSubmit(e) {
//     e.preventDefault();
//     const data = {
//       Fullname: e.target.Fullname.value,
//       email: e.target.email.value,
//       password: e.target.password.value, // lowercase to match the input
//     };

//     setRegisterData(data); // save to global context
//     console.log("Registered data:", data);

//     // Optionally navigate to dashboard or login after registration
//     navigate("/");
//   }

//   return (
//     <div className="flex justify-between h-[700px] !w-full">
//       {/* Left side */}
//       <div className="Logo1 w-[50%] bg-red-500 flex flex-col items-center justify-center">
//         <Text
//           type="p"
//           title="INSPIRED BY THE FUTURE:"
//           classList="!text-[20px] text-white  mb-[16px]"
//         />
//         <Heading
//           classList="text-white"
//           type="h2"
//           title="THE VISION UI DASHBOARD"
//         />
//       </div>

//       {/* Right side */}
//       <div className="Logo2 w-[50%]">
//         <div className="flex flex-col items-center justify-center m-auto mt-[150px]">
//           <Heading
//             title="Welcome!"
//             type="h2"
//             classList="text-white text-[30px] font-extrabold"
//           />
//           <Text
//             type="p"
//             title="Use these awesome forms to login or create new account in your project for free."
//             classList="!text-[14px] text-white mb-[16px]"
//           />

//           <form
//             onSubmit={handleRegSubmit}
//             className="w-[350px] items-center justify-center"
//           >
//             <label className="!mb-[15px] block">
//               <Text
//                 classList="!mb-[15px] !pl-[4.5px] text-white"
//                 title="Name"
//                 type="span"
//               />
//               <Input
//                 type="text"
//                 name="Fullname"
//                 placeholder="Your full name"
//                 classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//               />
//             </label>

//             <label className="block mt-[15px]">
//               <Text
//                 classList="!mb-[14px] !pl-[4.5px] text-white"
//                 title="Email"
//                 type="span"
//               />
//               <Input
//                 type="email"
//                 name="email"
//                 placeholder="Enter your Email"
//                 classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//               />
//             </label>

//             <label className="mt-[24px] block">
//               <Text
//                 classList="!mb-[14px] !pl-[4.5px] text-white"
//                 title="Password"
//                 type="span"
//               />
//               <Input
//                 type="password"
//                 name="password"
//                 placeholder="Enter your Password"
//                 classList="w-full h-[50px] pl-[20px] border-[2px] border-[#ffffff] outline-none text-white rounded-[20px] placeholder:text-white"
//               />
//             </label>

//             <button
//               type="submit"
//               className="bg-[#0075FF] text-white w-full py-[15px] mt-5 font-bold text-[15px] rounded-[12px] cursor-pointer"
//             >
//               Sign up
//             </button>

//             <span className="gap-15 mb-5 !pt-4 !items-center !text-center flex text-white">
//               if you have an acc just{" "}
//               <span
//                 className="text-white cursor-pointer"
//                 onClick={() => navigate("/login")}
//               >
//                 Sign in
//               </span>
//             </span>

//             <Text
//               title="@ 2021, Made with ❤️ by Simmmple & Creative Tim for a better web"
//               type="span"
//               classList="pt-4 text-white"
//             />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;
