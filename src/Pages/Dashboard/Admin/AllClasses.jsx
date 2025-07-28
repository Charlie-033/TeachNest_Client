import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/UI/Loading";
import { useNavigate } from "react-router";

const AllClasses = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [selectedClass, setSelectedClass] = useState(null);
  const navigate = useNavigate();

  // 1. Fetch all classes
  const { data: allClasses = [], isLoading } = useQuery({
    queryKey: ["allClasses"],
    queryFn: async () => {
      const res = await axiosSecure.get("/classes");
      return res.data;
    },
  });

  // 2. Approve mutation
  const approveMutation = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.patch(`/classes/${id}`, { status: "accepted" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["allClasses"]);
      Swal.fire("Approved ✅", "Class has been accepted", "success");
    },
  });

  // 3. Reject mutation
  const rejectMutation = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.patch(`/classes/${id}`, { status: "rejected" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["allClasses"]);
      Swal.fire("Rejected ❌", "Class has been rejected", "info");
    },
  });

  if (isLoading) return <Loading/>;

  return (
    <div className="overflow-x-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">All Classes</h2>
      <table className="table w-full text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th>Image</th>
            <th>Title</th>
            <th>Teacher Email</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {allClasses.map((cls) => (
            <tr key={cls._id}>
              <td>
                <img src={cls.image} alt="Class" className="w-16 h-16 object-cover rounded" />
              </td>
              <td>{cls.title}</td>
              <td>{cls.email}</td>
              <td>
                <span
                  onClick={() => setSelectedClass(cls)}
                  className="underline text-blue-600 cursor-pointer"
                  title="Click to view full description"
                >
                  {cls.description?.length > 20
                    ? cls.description.slice(0, 20) + "..."
                    : cls.description}
                </span>
              </td>
              <td>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    cls.status === "accepted"
                      ? "bg-green-100 text-green-600"
                      : cls.status === "rejected"
                      ? "bg-red-100 text-red-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {cls.status}
                </span>
              </td>
              <td className="space-x-1">
                <button
                  disabled={cls.status === "accepted"}
                  onClick={() => approveMutation.mutate(cls._id)}
                  className="btn btn-xs btn-success"
                >
                  Approve
                </button>
                <button
                  disabled={cls.status === "rejected"}
                  onClick={() => rejectMutation.mutate(cls._id)}
                  className="btn btn-xs btn-error"
                >
                  Reject
                </button>
              </td>
              <td>
                <button
                  className="btn btn-xs btn-info"
                  disabled={cls.status !== "accepted"}
                  onClick={() => navigate(`/dashboard/class/progress/${cls._id}`)}
                >
                  Progress
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for full description */}
      {selectedClass && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full relative">
            <button
              onClick={() => setSelectedClass(null)}
              className="absolute top-2 right-2 text-xl"
            >
              ❌
            </button>
            <h3 className="text-lg font-semibold mb-2">Class Description</h3>
            <p>{selectedClass.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllClasses;
