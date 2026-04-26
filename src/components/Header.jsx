import React from 'react'
import { FaChevronDown } from "react-icons/fa";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { IoChevronDownOutline } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";
import logo from '../assets/logo.png'

const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    const navItems = [
        "About Us",
        "Areas of Work",
        "Products & Solutions",
        "Our Platform",
        "Ecosystem",
        "Resources",
    ];




  return (
    <header>
        <div className="bg-[#acf7f14d] flex justify-end pr-8 lg:pr-30">
            <ul className="flex lg:gap-8 gap-4 py-2 mb-0 items-center text-[#0b1f5c]">
                <li>Events</li>
                <li>Contact Us</li>
                <li className="flex items-center gap-2">
                    <i className="fi fi-gb"></i>Eng<FaChevronDown />
                </li>
            </ul>
        </div>
        <nav className="bg-white py-3 shadow-sm sticky top-0 z-50" id="mainNav">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                <a href="#" className="flex items-center">
                <img
                    src={logo}
                    loading="lazy"
                    alt="logo"
                    className="w-[100px] h-[40px] object-contain"
                />
                </a>
                <div className="hidden lg:flex items-center">
                    <ul className="flex items-center gap-4 text-md font-medium text-black text-bold">
                        {navItems.map((item, index) => (
                        <li
                            key={index}
                            className="flex items-center gap-1 cursor-pointer hover:text-blue-600"
                        >
                            <a href="#">{item}</a>
                            <IoChevronDownOutline size={16} className='text-[#39c6e6] mt-1' />
                        </li>
                        ))}

                        <li className="ml-4 cursor-pointer hover:text-blue-600">
                        <FaSearch size={18} />
                        </li>
                    </ul>
                </div>
                <button
                    className="lg:hidden text-3xl text-gray-700"
                    onClick={() => setMenuOpen(!menuOpen)}
                    >
                    {menuOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>
            {menuOpen && (
                <div className="lg:hidden bg-white mt-2 border-t shadow-md px-4 py-4">
                    <ul className="flex flex-col gap-4 text-gray-700 font-medium">
                        {navItems.map((item, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-center pb-2 cursor-pointer hover:text-blue-600 "
                        >
                            <a href="#">{item}</a>
                            <IoChevronDownOutline size={18} className='text-[#39c6e6]'/>
                        </li>
                        ))}

                        <li className="pt-2 flex cursor-pointer justify-center hover:text-blue-600">
                            <FaSearch size={18} />
                        </li>
                    </ul>
                </div>
            )}
        </nav>

    </header>
  )
}

export default Header