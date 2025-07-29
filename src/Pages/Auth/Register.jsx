import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";
import SocialLogin from "./SocialLogin";
import axios from "axios";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import Swal from "sweetalert2";

const Register = () => {
  const { signUp, updateUserProfile } = useAuth();
  const AxiosURL = useAxios();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    // console.log(data);
    const { email, password, name } = data;

    // ⬇️ Upload image before signUp
    const imageFile = data.image[0];
    // console.log(imageFile);
    // URL.createObjectURL(image);
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const uploadRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_ImgBB_Key}`,
        formData
      );

      const imageUrl = uploadRes.data?.data?.url;

      const userCredential = await signUp(email, password);
      // console.log("User registered successfully:", userCredential.user);

      const userInfo = {
        name,
        image: imageUrl,
        email,
        role: "student",
        created_at: new Date(),
        last_logged_in: new Date(),
      };

      const response = await AxiosURL.post("/users", userInfo);
      // console.log(response.data);

      const profileInfo = {
        displayName: name,
        photoURL: imageUrl,
      };

      await updateUserProfile(profileInfo);
      // console.log("Profile info updated!");

      navigate(from, { replace: true });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.message || "Something went wrong.",
      });
      console.error("Error in registration process:", error);
    }}

    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md bg-white shadow-xl rounded-xl p-8"
        >
          <div className="card-body">
            <h1 className="text-4xl font-semibold text-center text-primary mb-2">
              Create an Account
            </h1>
            <h3 className="text-lg text-center text-gray-600 mb-4">
              Sign up on TeachNest
            </h3>

            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset className="space-y-4">
                {/* Name field */}
                <label className="label">Name</label>
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="input input-bordered w-full border-b"
                  placeholder="Your Name"
                />
                {errors.name?.type === "required" && (
                  <p className="text-red-500">Name is required</p>
                )}

                {/* Image field */}
                <input
                  type="file"
                  accept="image/*"
                  {...register("image", { required: "Image is required" })}
                  className="file-input file-input-bordered w-full"
                />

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
                  <a className="link link-hover underline text-sm">
                    Forgot password?
                  </a>
                </div>

                <button className="btn btn-primary text-[#50727B] w-full mt-2">
                  Sign Up
                </button>

                <p className="text-center mt-4 font-medium">
                  Already have an account?{" "}
                  <Link to={"/login"} className="text-primary font-semibold">
                    Login
                  </Link>
                </p>

                <p className="text-center text-gray-500 mt-2">OR</p>
              </fieldset>
            </form>

            {/* Google Login button */}
            <SocialLogin />
          </div>
        </motion.div>
      </div>
    );
  };

export default Register;
