import { useEffect } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import useAuth from "./useAuth";

const axiosSecure = axios.create({
  baseURL: "https://teach-nest-server.vercel.app"
});

const useAxiosSecure = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Request Interceptor - attach token
    const requestInterceptor = axiosSecure.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("token");
        // if (user?.accessToken) {
        //   config.headers.Authorization = `Bearer ${user.accessToken}`;
        // }
        if(token){
          config.headers.Authorization = `Bearer ${token}`
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response Interceptor - handle 401/403 and logout
    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401 || error.response?.status === 403) {
          console.warn("Unauthorized. Logging out...");
          await logOut(); // uses your useAuth signOut function
          navigate("/login");
        }
        return Promise.reject(error);
      }
    );

    // Clean up to prevent multiple interceptors
    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [user, logOut, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;