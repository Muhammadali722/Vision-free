import { Logo } from "../assets/icons"

const LogoNavBar = () => {
    return (
        <div className="flex ">
            <div className="flex justify-between">
                {/* <img className="w-[135px] h-[14px]" src={Logo} alt="Logo Img"></img> */}
                <nav>
                    <ul className="flex justify-between">
                        <li className="flex gap-5">
                            <span className="text-white cursor-pointer text-[10px] font-bold ">DASHBOARD</span>
                            <span className="text-white cursor-pointer text-[10px] font-bold ">PROFILE</span>
                            <span className="text-white cursor-pointer text-[10px] font-bold ">SIGN UP</span>
                            <span className="text-white cursor-pointer text-[10px] font-bold ">SIGN IN</span>
                        </li>
                        {/* <button className="w-[150px] h-[150px] rounded-md bg-blue "></button> */}
                    </ul>
                </nav>
            </div>
        </div>
    )
}

export default LogoNavBar