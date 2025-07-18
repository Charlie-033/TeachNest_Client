import React from "react";
import { Link, NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";
import Logo from "./Logo";
import NavbarEnd from "../UI/NavbarEnd";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const handleLogOut = () => {
    logOut()
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const navItems = (
    <>
      <li>
        <NavLink
          className="text-[#50727B] px-5 py-1 border-b-2 border-transparent hover:border-[#50727B] transition-all duration-400 font-medium hover:font-semibold"
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/all-class"
          className="text-[#50727B] px-5 py-1 border-b-2 border-transparent hover:border-[#50727B] transition-all duration-400 font-medium hover:font-semibold"
        >
          All Classes
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/teach-on-teachnest"
          className="text-[#50727B] px-5 py-1 border-b-2 border-transparent hover:border-[#50727B] transition-all duration-400 font-medium hover:font-semibold"
        >
          Teach on TeachNest
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="shadow-sm bg-white sticky z-50 px-4 md:px-8 lg:px-16 xl:px-20 2xl:px-24">
      <div className="navbar rounded-lg">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navItems}
            </ul>
          </div>
          <div className="flex items-center gap-3">
            <Logo /> <span className="text-lg md:text-3xl text-[#50727B] font-bold block md:flex">TeachNest</span>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-lg text-gray-800">
            {navItems}
          </ul>
        </div>
        <NavbarEnd user={user} handleLogOut={handleLogOut} />
      </div>
    </div>
  );
};

export default Navbar;
