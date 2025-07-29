import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ClassDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [showModal, setShowModal] = useState(false);

  // 1. Get class details
  const { data: classInfo = {} } = useQuery({
    queryKey: ["classDetails", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/classes/${id}`);
      return res.data;
    },
  });

  // 2. Get total assignment count
  const { data: totalAssignments = 0 } = useQuery({
    queryKey: ["assignmentsCount", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/assignments/count/${id}`);
      return res.data.count;
    },
  });

  // 3. Get total submission count
  const { data: totalSubmissions = 0 } = useQuery({
    queryKey: ["submissionCount", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/submissions/count/${id}`);
      return res.data.count;
    },
  });

  // 4. Create Assignment Mutation
  const assignmentMutation = useMutation({
    mutationFn: async (assignmentData) => {
      const res = await axiosSecure.post("/assignments", assignmentData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["assignmentsCount"]);
      setShowModal(false);
      Swal.fire("Created!", "Assignment added successfully.", "success");
    },
    onError: () => {
      Swal.fire("Error", "Failed to add assignment.", "error");
    },
  });

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    const form = e.target;
    const newAssignment = {
      title: form.title.value,
      deadline: form.deadline.value,
      description: form.description.value,
      classId: id,
      teacher: classInfo.name
    };
    assignmentMutation.mutate(newAssignment);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">{classInfo.title}</h2>

      {/* Class Progress Section */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="card bg-green-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium">Total Enrollments</h3>
          <p className="text-2xl font-bold">{classInfo.enrolled || 0}</p>
        </div>
        <div className="card bg-blue-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium">Total Assignments</h3>
          <p className="text-2xl font-bold">{totalAssignments}</p>
        </div>
        <div className="card bg-yellow-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium">Total Submissions</h3>
          <p className="text-2xl font-bold">{totalSubmissions}</p>
        </div>
      </div>

      {/* Assignment Create Button */}
      <div className="text-right">
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          ➕ Create Assignment
        </button>
      </div>

      {/* Assignment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Add New Assignment</h3>
            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <input
                type="text"
                name="title"
                placeholder="Assignment Title"
                required
                className="input input-bordered w-full"
              />
              <input
                type="date"
                name="deadline"
                required
                className="input input-bordered w-full"
              />
              <textarea
                name="description"
                placeholder="Description"
                required
                className="textarea textarea-bordered w-full"
              ></textarea>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-sm btn-primary"
                  disabled={assignmentMutation.isLoading}
                >
                  {assignmentMutation.isLoading ? "Adding..." : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassDetails;
