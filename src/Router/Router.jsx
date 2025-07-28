import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import TeachForm from "../Pages/Form/TeachForm";
import PrivateRoute from "../routes/PrivateRoute";
import Forbidden from "../Pages/Others/Forbidden";
import Error from "../Pages/Others/Error";
import DashboardLayout from "../Layouts/DashboardLayout";
import AdminRoute from "../routes/AdminRoute";
import TeacherRequest from "../Pages/Dashboard/Admin/TeacherRequest";
import ManageUsers from "../Pages/Dashboard/Admin/ManageUsers";
import MyProfile from "../Pages/Dashboard/Shared/MyProfile";
import TeacherRoute from "../routes/TeacherRoute";
import AddClass from "../Pages/Dashboard/Teacher/AddClass";
import AllClasses from "../Pages/Dashboard/Admin/AllClasses";
import MyClasses from "../Pages/Dashboard/Teacher/MyClasses";
import UpdateClass from "../Pages/Dashboard/Teacher/UpdateClass";


export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                index: true,
                element: <Home/>
            },
            {
                path: '/register',
                element: <Register/>
            },
            {
                path: '/login',
                element: <Login/>
            },
            {
                path: '/teach-on-teachnest',
                element: <PrivateRoute>
                        <TeachForm/>
                    </PrivateRoute>
            },
            {
                path: '/forbidden',
                element: <Forbidden/>
            },
            {
                path: '*',
                element: <Error/>
            }
        ]
    },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashboardLayout/></PrivateRoute>,
        children: [
            {
                index: true,
                element: <MyProfile/>
            },
            // Admin routes
            {
                path: 'teachers-requests',
                element: <AdminRoute><TeacherRequest/></AdminRoute>
            },
            {
                path: 'manage-users',
                element: <AdminRoute><ManageUsers/></AdminRoute>
            },
            {
                path: 'all-classes',
                element: <AdminRoute><AllClasses/></AdminRoute>
            },
            // Teacher Route
            {
                path: 'add-class',
                element: <TeacherRoute><AddClass/></TeacherRoute>
            },
            {
                path: 'my-classes',
                element: <TeacherRoute><MyClasses/></TeacherRoute>
            },
            {
                path: 'my-class/edit/:id',
                element: <TeacherRoute><UpdateClass/></TeacherRoute>
            }
        ]
    }
])