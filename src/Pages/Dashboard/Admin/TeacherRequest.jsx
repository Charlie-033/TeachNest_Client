import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaCheck, FaTimes } from "react-icons/fa";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const TeacherRequest = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // 1. Get all teacher requests
  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["teacherRequests"],
    queryFn: async () => {
      const res = await axiosSecure.get("/teacher-requests");
      return res.data;
    },
  });

  // 2. Accept Mutation
  const acceptMutation = useMutation({
    mutationFn: async (request) => {
      // 1. Update user role
      await axiosSecure.patch(`/users/role/${request.email}`, {
        role: "teacher",
      });

      // 2. Update request status
      await axiosSecure.patch(`/teacher-requests/${request._id}`, {
        status: "accepted",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["teacherRequests"]);
      Swal.fire("Accepted", "User role updated to teacher.", "success");
    },
    onError: () => {
      Swal.fire("Error", "Could not accept request", "error");
    },
  });

  // 3. Reject Mutation
  const rejectMutation = useMutation({
    mutationFn: async (request) => {
      // 1. Update request status to "rejected"
      await axiosSecure.patch(`/teacher-requests/${request?._id}`, {
        status: "rejected",
      });

      // 2. Set user role back to "student"
      await axiosSecure.patch(`/users/role/${request.email}`, {
        role: "student",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["teacherRequests"]);
      Swal.fire("Rejected 🚫", "User request has been rejected.", "info");
    },
    onError: () => {
      Swal.fire("Error ❌", "Failed to reject request.", "error");
    },
  });

  if (isLoading)
    return <p className="text-center py-10">Loading requests...</p>;

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Teacher Requests</h2>
      <div className="overflow-x-auto">
        <table className="table w-full bg-white shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Experience</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req, idx) => (
              <tr key={req._id}>
                <td>{idx + 1}</td>
                <td>{req.name}</td>
                <td>{req.email}</td>
                <td>{req.experience}</td>
                <td>{req.title}</td>
                <td>{req.category}</td>
                <td>
                  <span
                    className={`capitalize px-2 py-1 rounded text-white ${
                      req.status === "pending"
                        ? "bg-yellow-500"
                        : req.status === "rejected"
                        ? "bg-red-500"
                        : "bg-gray-400"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => acceptMutation.mutate(req)}
                    disabled={req.status === "accepted"}
                  >
                    <FaCheck />
                  </button>
                  <button
                    className="btn btn-error btn-sm"
                    onClick={() => rejectMutation.mutate(req)}
                    disabled={req.status === "rejected"}
                  >
                    <FaTimes />
                  </button>
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center py-4">
                  No teacher requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherRequest;
