import React from "react";
import SiteBar from "../../modules/SiteBar";
import {
  Fast1,
  Fast2,
  Fast3,
  Project1,
  Project2,
  Statistic,
  Statistic2,
  World1,
  World2,
  World3,
  World4,
} from "../../assets/images";
import { Text } from "../../Components";

const Home = () => {
  return (
    <div className="overflow-x-auto h-[100vh] ">
      <SiteBar />
      <div className="flex flex-col pt-[20px]">
        <div className="World-News flex gap-5">
          <img
            className="w-[260px] h-[70px] "
            src={World1}
            alt="World news are here "
          ></img>
          <img
            className="w-[260px] h-[70px] "
            src={World2}
            alt="World news are here "
          ></img>
          <img
            className="w-[260px] h-[70px] "
            src={World3}
            alt="World news are here "
          ></img>
          <img
            className="w-[260px] h-[70px] "
            src={World4}
            alt="World news are here "
          ></img>
        </div>
        <div className="flex gap-3 mt-4">
          <img
            className="w-[420px] h-[260px] "
            src={Fast1}
            alt="test how fast is your internet"
          ></img>
          <img
            className="w-[230px] h-[260px]"
            src={Fast2}
            alt="test how fast is your internet"
          ></img>
          <img
            className="w-[420px] h-[260px]"
            src={Fast3}
            alt="test how fast is your internet"
          ></img>
        </div>
        <div className="Statistics gap-3 flex mt-4 ">
          <img className="w-[610px] h-[400px]" src={Statistic} alt="How is ur stats are going"></img>
          <img className="w-[470px] h-[400px]" src={Statistic2} alt="How is ur stats are going"></img>
        </div>
        <div className="flex gap-3 mt-3">
          <img className="w-[640px] h-[390px] " src={Project1} alt="Projects Picture"></img>
          <img className="w-[460px] h-[400px] " src={Project2} alt="Projects Picture"></img>
        </div>
        <div className="flex justify-between py-5 text-white">
          <Text classList={"text-white"} type={"span"} title={"@ 2021, Made with ❤️ by Simmmple & Creative Tim for a better web"}></Text>
          <div className="gap-10 flex pr-5">
            <Text type={"span"} title={"Marketplace"} classList={"text-white cursor-pointer"}></Text>
            <Text type={"span"} title={"blog"} classList={"text-white cursor-pointer"}></Text>
            <Text type={"span"} title={"License"} classList={"text-white cursor-pointer"}></Text>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
