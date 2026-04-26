import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiOutlineMailOpen } from "react-icons/hi";
import logo from '../assets/logo.png'

function Footer() {

    const socialIcons = [
        {
            id: 1,
            icon: <FaFacebookF />,
        },
        {
            id: 2,
            icon: <FaXTwitter />,
        },
        {
            id: 3,
            icon: <FaLinkedinIn />,
        },
        {
            id: 4,
            icon: <FaYoutube />,
        },
    ];

    const navs = ["Home","Our People","Our Impact","Financials","DIGIT Sandbox","Contact Us"]

  return (
    <footer>

      <div className="bg-[#dceaf5] py-5 lg:py-10">
        <div className="max-w-6xl mx-auto px-4">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <img
                src={logo}
                loading="lazy"
                alt="eGov Logo"
                className="w-[130px] mb-8"
              />

              <p className="text-[#1a2f73] text-[18px] leading-10 max-w-[420px]">
                Catalysing digital transformation in
                public service delivery at speed & scale.
              </p>

              <div className="flex gap-4 mt-5 lg:mt-10">
                {socialIcons.map(icon=>(
                    <a
                        href="#"
                        key={icon.id}
                        className="transition duration-300 w-12 h-12 rounded-full border border-[#1a2f73] flex items-center justify-center hover:text-white hover:bg-[#1a2f73] text-[#1a2f73] text-xl"
                    >
                        {icon.icon}
                    </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[#1a2f73] text-[1.5rem] font-semibold mb-8">
                Useful Links
              </h3>

              <div className="grid grid-cols-2 gap-y-3 lg:gap-y-6 text-[#1a2f73] text-[18px]">
                {navs.map(nav=>(
                    <a href="#" className="transition duration-300 hover:underline">{nav}</a>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 lg:col-span-1">
              <h3 className="text-[#1a2f73] text-[1.5rem] font-semibold mb-4 lg:mb-8">
                Subscribe Now
              </h3>

              <p className="text-[#1a2f73] text-[18px] leading-9 mb-4 lg:mb-8 max-w-[430px]">
                Receive regular updates of our monthly newsletter
                DOT – in your inbox.
              </p>

              <div className="flex w-full max-w-[450px] bg-white rounded-full overflow-hidden">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="flex-1 px-6 py-5 outline-none text-gray-600"
                />

                <button className="w-[70px] bg-[#f68b1f] flex items-center justify-center text-white text-2xl">
                  <HiOutlineMailOpen />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-[#0d79c7] py-3">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row justify-between items-center gap-4">

          <p className="text-white text-[18px] text-center">
            &copy;2024. eGov. All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a href="#" className="text-white text-[18px]">
              Privacy Policy
            </a>

            <a href="#" className="text-white text-[18px]">
              Terms and Conditions
            </a>
          </div>

         {/*  <button className="w-10 h-10 rounded bg-[#23429c] flex items-center justify-center text-white">
            <FaArrowUp />
          </button> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;