import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useEffect } from "react";
import Loading from "../../../Components/UI/Loading";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import axios from "axios";

const UpdateClass = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  // 1. Fetch class data by ID
  const { data: classData, isLoading } = useQuery({
    queryKey: ["class", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/classes/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  // 2. Pre-fill form when data is fetched
  useEffect(() => {
    if (classData) {
      reset({
        title: classData.title,
        price: classData.price,
        description: classData.description,
      });
    }
  }, [classData, reset]);

  // 3. Update Mutation
  const updateMutation = useMutation({
    mutationFn: async (updatedData) => {
      const res = await axiosSecure.patch(`/classes/${id}`, updatedData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["myClasses"]);
      Swal.fire("Updated ✅", "Class updated successfully!", "success");
      navigate("/dashboard/my-classes");
    },
    onError: () => {
      Swal.fire("Error ❌", "Failed to update class", "error");
    },
  });

  const onSubmit = async (data) => {
    try {
      let imageUrl = classData.image;
      const imageFile = data.image?.[0];

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const uploadRes = await axios.post(
          `https://api.imgbb.com/1/upload?key=${
            import.meta.env.VITE_ImgBB_Key
          }`,
          formData
        );
        imageUrl = uploadRes.data?.data?.url;
      }

      const updateDoc = {
        ...data,
        image: imageUrl,
      };

      updateMutation.mutate(updateDoc);
    } catch (error) {
      Swal.fire("Error", "Failed to update class", "error");
    }
  };

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Class</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <div>
          <label className="font-semibold">Title</label>
          <input
            type="text"
            {...register("title")}
            className="input input-bordered w-full border-b"
          />
        </div>

        {/* Price */}
        <div>
          <label className="font-semibold">Price</label>
          <input
            type="number"
            {...register("price")}
            className="input input-bordered w-full border-b"
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold">Description</label>
          <textarea
            {...register("description")}
            className="textarea textarea-bordered w-full border-b"
            rows={4}
          ></textarea>
        </div>

        {/* Image */}
        <div>
          <label className="font-medium">Image URL</label>
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            className="file-input file-input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          className="btn btn-info w-full"
          disabled={updateMutation.isLoading}
        >
          {updateMutation.isLoading ? "Updating..." : "Update Class"}
        </button>
      </form>
    </div>
  );
};

export default UpdateClass;
