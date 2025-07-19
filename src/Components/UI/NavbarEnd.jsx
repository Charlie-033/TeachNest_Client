import { Link } from "react-router";
import { useState } from "react";
import "./animation.css";

const NavbarEnd = ({ user, handleLogOut }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <div className="navbar-end relative">
      {!user ? (
        <Link to="/login" className="border px-3 py-1.5 bg-[#50727B] text-gray-300 transition duration-500 ease-in-out animate-fade-in">
          Login
        </Link>
      ) : (
        <div className="relative">
          <img
            src={user.photoURL || "/default-profile.png"}
            alt="Profile"
            className="w-10 h-10 rounded-full cursor-pointer border-2 border-primary"
            onClick={toggleDropdown}
          />

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-lg z-50 py-2">
              <div className="px-4 py-2 text-gray-800 font-semibold">
                {user.displayName || "User"}
              </div>
              <hr />
              <Link
                to="/dashboard"
                className="block px-4 py-2 hover:bg-gray-100 text-black"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogOut}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-black"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NavbarEnd;


// After

// import { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import useUserInfo from "../../hooks/useUserInfo"; // your custom hook

// const NavbarEnd = ({ handleLogout }) => {
//   const { userInfo } = useUserInfo();
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   // ✅ Close dropdown on outside click
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target)
//       ) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div className="navbar-end">
//       {userInfo?.photo ? (
//         <div className="relative" ref={dropdownRef}>
//           <button
//             className="btn btn-ghost btn-circle avatar"
//             onClick={() => setIsOpen((prev) => !prev)}
//           >
//             <div className="w-10 rounded-full">
//               <img src={userInfo.photo} alt="User" />
//             </div>
//           </button>

//           {isOpen && (
//             <ul className="absolute right-0 mt-3 z-50 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
//               <li>
//                 <span className="text-sm font-semibold">{userInfo.name}</span>
//               </li>
//               <li>
//                 <Link to="/dashboard">Dashboard</Link>
//               </li>
//               <li>
//                 <button onClick={handleLogout}>Logout</button>
//               </li>
//             </ul>
//           )}
//         </div>
//       ) : (
//         <Link to="/login" className="btn btn-primary text-white">Login</Link>
//       )}
//     </div>
//   );
// };

// export default NavbarEnd;

