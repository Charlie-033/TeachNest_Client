import React from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { motion } from "framer-motion";
import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";
import SocialLogin from "./SocialLogin";
import Swal from "sweetalert2";

const Login = () => {
    const {signIn} = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const Axios = useAxios()
    const { register, handleSubmit, watch, formState: {errors} } = useForm();

  const from = location.state?.from?.pathname || "/"
  // console.log(location);

  // Login submission
  const onSubmit = async (data) => {
  const { email, password } = data;

  try {
    const userCredential = await signIn(email, password);
    const user = userCredential.user;
    console.log("User logged in successfully:", user);

    // ✅ Update last_logged_in time
    // const userInfo = {
    //   email: user?.email,           // must match backend's query
    //   last_logged_in: new Date()    // use current time
    // };

    // const response = await Axios.post('/users', userInfo);
    // console.log("User updated:", response.data);

    navigate(from, { replace: true });
  } catch (error) {
    Swal.fire("Error logging in user!", error)
    console.error("Error logging in user:", error);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="w-full max-w-md bg-white shadow-xl rounded-xl p-8"
  >
    <div className="card-body">
      <h1 className="text-4xl font-semibold text-center text-primary mb-2">
        Welcome Back!
      </h1>
      <h3 className="text-lg text-center text-gray-600 mb-4">
        Login with ProFast
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="space-y-4">
          {/* Email field */}
          <label className="label">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input input-bordered w-full border-b"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}

          {/* Password field */}
          <label className="label">Password</label>
          <input
            type="password"
            {...register("password", { required: true, minLength: 6 })}
            className="input input-bordered w-full border-b"
            placeholder="Password"
          />
          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required!</p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">
              Password must be 6 characters or longer!
            </p>
          )}

          <div className="text-right">
            <a className="link link-hover underline text-sm">Forgot password?</a>
          </div>

          <button className="btn btn-primary text-[#50727B] w-full mt-2">
            Login
          </button>

          <p className="text-center mt-4 font-medium">
            Don't have an account?{" "}
            <Link to={"/register"} className="text-primary font-semibold">
              Register
            </Link>
          </p>

          <p className="text-center text-gray-500 mt-2">OR</p>
        </fieldset>
      </form>

      <SocialLogin />
    </div>
  </motion.div>
</div>
  );
};

export default Login;