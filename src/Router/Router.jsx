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
        children: []
    }
])