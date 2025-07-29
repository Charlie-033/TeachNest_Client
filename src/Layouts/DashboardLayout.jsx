import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router";
import {
  FaBars,
  FaTimes,
  FaUserShield,
  FaChalkboardTeacher,
  FaUserGraduate,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { ImProfile } from "react-icons/im";
import useRole from "../hooks/useRole";
import Loading from "../Components/UI/Loading";

const DashboardLayout = () => {
  const { role, isRoleLoading } = useRole();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isRoleLoading) return <Loading />;

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
    document.body.style.overflow = sidebarOpen ? "auto" : "hidden";
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white shadow-lg z-50 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="flex items-center justify-between md:justify-center p-4 border-b border-gray-700">
          <Link
            to="/"
            className="text-2xl font-bold text-white hover:text-yellow-400"
            onClick={closeSidebar}
          >
            TeachNest
          </Link>
          <button onClick={toggleSidebar} className="md:hidden">
            <FaTimes size={22} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          <NavLink
            to="/dashboard"
            end
            onClick={closeSidebar}
            className={({ isActive }) =>
              `block py-2 px-4 rounded hover:bg-gray-800 ${
                isActive && "bg-gray-700"
              }`
            }
          >
            <ImProfile className="inline mr-2" />
            Profile
          </NavLink>

          {role === "admin" && (
            <>
              <NavLink
                to="/dashboard/manage-users"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                <FaUserShield className="inline mr-2" />
                Manage Users
              </NavLink>
              <NavLink
                to="/dashboard/teachers-requests"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                📝 Teachers Requests
              </NavLink>
              <NavLink
                to="/dashboard/all-classes"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                <FaUserGraduate className="inline mr-2" />
                All Classes
              </NavLink>
            </>
          )}

          {role === "teacher" && (
            <>
              <NavLink
                to="/dashboard/my-classes"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                <FaChalkboardTeacher className="inline mr-2" />
                My Classes
              </NavLink>
              <NavLink
                to="/dashboard/add-class"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                ➕ Add Class
              </NavLink>
            </>
          )}

          {role === "student" && (
            <>
              <NavLink
                to="/dashboard/enrolled-classes"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                <FaUserGraduate className="inline mr-2" />
                My Enroll Class
              </NavLink>
              {/* <NavLink
                to="/dashboard/payment-history"
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `block py-2 px-4 rounded hover:bg-gray-800 ${
                    isActive && "bg-gray-700"
                  }`
                }
              >
                💳 Payment History
              </NavLink> */}
            </>
          )}
        </nav>
      </aside>

      {/* Mobile Nav Toggle */}
      <div className="md:hidden fixed top-0 left-0 z-40 w-full bg-gray-900 text-white p-4 flex items-center justify-between shadow-md">
        <h2 className="text-xl font-semibold">Dashboard</h2>
        <button onClick={toggleSidebar}>
          <FaBars size={22} />
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 bg-gray-100 min-h-screen w-full md:ml-64 mt-16 md:mt-0">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
