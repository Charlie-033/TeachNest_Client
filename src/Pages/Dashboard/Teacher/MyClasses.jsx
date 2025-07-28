import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import Loading from "../../../Components/UI/Loading";

const MyClasses = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // 1. Get all classes by current user
  const { data: myClasses = [], isLoading } = useQuery({
    queryKey: ["myClasses", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/classes/teacher?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  // 2. Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.delete(`/classes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["myClasses"]);
      Swal.fire("Deleted!", "Your class has been removed.", "success");
    },
    onError: () => {
      Swal.fire("Error", "Failed to delete class.", "error");
    },
  });

  // 3. UI
  if (isLoading) return <Loading/>;

  return (
    <div className="p-4 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {myClasses.map((cls) => (
        <div key={cls._id} className="card bg-white shadow-md p-4 rounded-xl space-y-3">
          <img
            src={cls.image}
            alt={cls.title}
            className="w-full h-40 object-cover rounded-md"
          />
          <h2 className="text-xl font-bold">{cls.title}</h2>
          <p><strong>Name:</strong> {cls.name}</p>
          <p><strong>Email:</strong> {cls.email}</p>
          <p><strong>Price:</strong> ${cls.price}</p>
          <p><strong>Description:</strong> {cls.description}</p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`px-2 py-1 rounded text-white ${
                cls.status === "accepted"
                  ? "bg-green-600"
                  : cls.status === "rejected"
                  ? "bg-red-500"
                  : "bg-yellow-500"
              }`}
            >
              {cls.status}
            </span>
          </p>

          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={() => navigate(`/dashboard/my-class/edit/${cls._id}`)}
              className="btn btn-sm btn-info"
            >
              Update
            </button>
            <button
              onClick={() => {
                Swal.fire({
                  title: "Are you sure?",
                  text: "You won't be able to revert this!",
                  icon: "warning",
                  showCancelButton: true,
                  confirmButtonColor: "#d33",
                  cancelButtonColor: "#3085d6",
                  confirmButtonText: "Yes, delete it!",
                }).then((result) => {
                  if (result.isConfirmed) {
                    deleteMutation.mutate(cls._id);
                  }
                });
              }}
              className="btn btn-sm btn-error"
            >
              Delete
            </button>
            <button
              onClick={() => navigate(`/dashboard/my-class/details/${cls._id}`)}
              className="btn btn-sm btn-secondary"
              disabled={cls.status !== "accepted"}
            >
              See Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyClasses;
