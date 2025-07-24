import { Link, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";
import "./animation.css";

const NavbarEnd = ({ user, handleLogOut }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

   // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setIsDropdownOpen(false);
  }, [location]);

  return (
    <div className="navbar-end relative" ref={dropdownRef}>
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