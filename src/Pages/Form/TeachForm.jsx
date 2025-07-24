import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const TeachForm = () => {
  const { user } = useAuth();
  const axiosURL = useAxios();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure()

  //   1. Get user details from DB by email
  const { data: dbUser, isLoading } = useQuery({
    queryKey: ["userProfile", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/email`, {
        params: { email: user.email },
      });
      return res.data;
    },
    enabled: !!user?.email,
  });

  // 2. Submit application mutation
  const submitMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await axiosSecure.post("/teacher-requests", formData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["userProfile"]);
      Swal.fire(
        "Submitted!",
        "Your request has been sent for review.",
        "success"
      );
      navigate("/");
    },
    onError: (err) => {
      Swal.fire(
        "Error",
        err?.response?.data?.message || "Something went wrong", 
        "error"
      );
    },
  });

  // 03.Resubmit while admin rejects
  const resubmitMutation = useMutation({
    mutationFn: async (email) => {
      const res = await axiosURL.patch(`/teacher-requests/${email}/resubmit`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["userProfile"]);
      Swal.fire(
        "Resubmitted!",
        "Your request is under review again.",
        "success"
      );
    },
    onError: (err) => {
      Swal.fire(
        "Error",
        err?.response?.data?.message || "Something went wrong",
        "error"
      );
    },
  });

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    const requestData = {
      name: dbUser.name,
      email: dbUser.email,
      image: dbUser.image,
      experience: data.experience,
      title: data.title,
      category: data.category,
      status: "pending",
      requested_at: new Date(),
    };
    submitMutation.mutate(requestData);
  };

  //   3. Conditional rendering
  if (isLoading) return <p>Loading...</p>;

  if (dbUser?.role === "teacher") {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-semibold text-green-600">
          You are already a verified teacher!
        </h2>
        <p className="mt-2 text-gray-500">
          Thank you for contributing to TeachNest.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8"
      >
        <div className="card-body">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-center text-primary mb-2">
            Apply to Become a Teacher
          </h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
            <div>
              <label className="font-medium">Name</label>
              <input
                type="text"
                defaultValue={user?.displayName}
                readOnly
                className="input input-bordered w-full border-b"
              />
            </div>

            {/* Image */}
            <div>
              <label className="font-medium">Photo</label>
              <img
                src={user?.photoURL}
                alt="User"
                className="w-24 h-24 rounded-full object-cover border"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-medium">Email</label>
              <input
                type="email"
                defaultValue={user?.email}
                readOnly
                className="input input-bordered w-full border-b"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="font-medium">Experience</label>
              <select
                {...register("experience")}
                className="select select-bordered w-full border-b"
              >
                <option value="beginner">Beginner</option>
                <option value="mid-level">Mid-Level</option>
                <option value="experienced">Experienced</option>
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="font-medium">Title</label>
              <input
                type="text"
                {...register("title", { required: true })}
                className="input input-bordered w-full border-b"
              />
            </div>

            {/* Category */}
            <div>
              <label className="font-medium">Category</label>
              <select
                {...register("category")}
                className="select select-bordered w-full border-b"
              >
                <option value="web development">Web Development</option>
                <option value="digital marketing">Digital Marketing</option>
                <option value="data science">Data Science</option>
                <option value="robotics">Robotics</option>
                <option value="graphic design">Graphic Design</option>
              </select>
            </div>

            {dbUser?.status === "rejected" ? (
              <button
                className="btn btn-warning w-full mt-4"
                onClick={() => resubmitMutation.mutate()}
                disabled={resubmitMutation.isLoading}
              >
                {resubmitMutation.isLoading
                  ? "Resubmitting..."
                  : "Request Another"}
              </button>
            ) : !dbUser?.status ? (
              <button
                className="btn btn-primary w-full mt-4"
                type="submit"
                disabled={submitMutation.isLoading}
              >
                {submitMutation.isLoading
                  ? "Submitting..."
                  : "Submit for Review"}
              </button>
            ) : null}
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default TeachForm;
