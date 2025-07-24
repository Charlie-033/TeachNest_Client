import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useEffect } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/UI/Loading";

const MyProfile = () => {
  const { user } = useAuth();
  const email = user?.email;
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure()

  // Fetch user profile
  const { data: userData = {}, isLoading } = useQuery({
    queryKey: ["userProfile", email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/email`,{
        params: {email}
      });
      return res.data;
    },
    enabled: !!email,
  });

  const { register, handleSubmit, reset } = useForm();

  // Sync form with loaded data
  useEffect(() => {
    if (userData) {
      reset({
        phone: userData.phone || "",
        address: userData.address || "",
        bio: userData.bio || "",
      });
    }
  }, []); //dependency [userData, reset]

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      await axiosSecure.patch(`/users/email/${email}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["userProfile", email]);
      Swal.fire("Updated ✅", "Your profile has been updated", "success");
    },
    onError: () => {
      Swal.fire("Error ❌", "Failed to update profile", "error");
    },
  });

  const onSubmit = (data) => {
    updateMutation.mutate(data);
  };

  if (isLoading) return <Loading/>;

  return (
    <div className="max-w-6xl mx-auto p-4 grid md:grid-cols-2 gap-6 mt-10">
      {/* Left Card - Profile Display */}
      <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
        <div className="flex flex-col items-center">
          <img
            src={user?.photoURL || "/default-profile.png"}
            alt="Profile"
            className="w-32 h-32 rounded-xl object-cover border-2 border-blue-600"
          />
          <h2 className="text-2xl font-semibold mt-4">{user?.displayName}</h2>
          <p className="text-gray-500">{user?.email}</p>
        </div>
        <div className="pt-4 text-sm text-gray-700 space-y-2">
          <p><strong>Role:</strong> {userData?.role || "student"}</p>
          <p><strong>Phone:</strong> {userData?.phone || "Not set"}</p>
          <p><strong>Address:</strong> {userData?.address || "Not set"}</p>
          <p><strong>Bio:</strong> {userData?.bio || "Not set"}</p>
        </div>
      </div>

      {/* Right Card - Editable Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 border-b pb-2">Update Info</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              {...register("phone")}
              type="text"
              className="w-full border rounded-md px-4 py-2 focus:outline-blue-400"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <input
              {...register("address")}
              type="text"
              className="w-full border rounded-md px-4 py-2 focus:outline-blue-400"
              placeholder="Enter your address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Bio</label>
            <textarea
              {...register("bio")}
              rows="3"
              className="w-full border rounded-md px-4 py-2 focus:outline-blue-400"
              placeholder="Write a short bio"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default MyProfile;
