import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import axios from "axios";

const AddClass = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const imageFile = data.image[0];
    // console.log(imageFile);
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const uploadRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_ImgBB_Key}`,
        formData
      );
      const imageUrl = uploadRes.data?.data?.url;
      // console.log(imageUrl);

      const classData = {
        ...data,
        name: user?.displayName,
        email: user?.email,
        image: imageUrl,
        status: "pending",
        enrolled: 0,
      };
      const res = await axiosSecure.post("/classes", classData);
      if (res.data.insertedId) {
        Swal.fire("Success 🎉", "Class added and pending approval.", "success");
        reset();
        navigate("/dashboard/my-classes"); // Adjust route if needed
      }
    } catch (error) {
      console.error("Failed to add class", error);
      Swal.fire("Error ❌", "Could not add class", "error");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6">Add a New Class</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-5"
      >
        {/* Title */}
        <div>
          <label className="font-medium">Class Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            className="input input-bordered w-full mt-1 border-b"
            placeholder="Enter class title"
          />
          {errors.title && (
            <span className="text-red-500">Title is required</span>
          )}
        </div>

        {/* Name (not editable) */}
        <div>
          <label className="font-medium">Instructor Name</label>
          <input
            type="text"
            value={user?.displayName}
            disabled
            className="input input-bordered w-full mt-1 border-b bg-gray-100"
          />
        </div>

        {/* Email (not editable) */}
        <div>
          <label className="font-medium">Instructor Email</label>
          <input
            type="text"
            value={user?.email}
            disabled
            className="input input-bordered w-full mt-1 border-b bg-gray-100"
          />
        </div>

        {/* Price */}
        <div>
          <label className="font-medium">Price ($)</label>
          <input
            type="number"
            step="1"
            {...register("price", { required: true, min: 1 })}
            className="input input-bordered w-full mt-1 border-b"
            placeholder="Enter price"
          />
          {errors.price && (
            <span className="text-red-500">Valid price is required</span>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="font-medium">Description</label>
          <textarea
            {...register("description", { required: true })}
            className="textarea textarea-bordered w-full mt-1 border-b"
            placeholder="Enter class description"
          />
          {errors.description && (
            <span className="text-red-500">Description is required</span>
          )}
        </div>

        {/* Image */}
        <div>
          <label className="font-medium">Image URL</label>
          <input
            type="file"
            accept="image/*"
            {...register("image", { required: "Image is required" })}
            className="file-input file-input-bordered w-full"
          />
          {errors.image && (
            <span className="text-red-500">Image file is required</span>
          )}
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-full mt-4">
          Add Class
        </button>
      </form>
    </div>
  );
};

export default AddClass;
