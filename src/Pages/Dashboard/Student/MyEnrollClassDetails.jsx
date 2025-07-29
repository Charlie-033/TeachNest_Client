import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import { useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/UI/Loading";
import AssignmentRow from "./AssignmentRow";
import useAuth from "../../../hooks/useAuth";

const MyEnrollClassDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const {user} = useAuth();
  const [showTERModal, setShowTERModal] = useState(false);
  const [rating, setRating] = useState(0);

  const {
    register: terRegister,
    handleSubmit: handleTERSubmit,
    reset: resetTERForm,
    formState: { errors: terErrors },
  } = useForm();

  // Fetch assignments for the enrolled class
  const { data: assignments = [], isLoading } = useQuery({
    queryKey: ["assignments", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/assignments/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  // Assignment submission mutation
  const submissionMutation = useMutation({
    mutationFn: async (data) => {
      await axiosSecure.post("/submissions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["assignments", id]);
      Swal.fire("Submitted ✅", "Assignment submitted successfully", "success");
    },
    onError: () => {
      Swal.fire("Error ❌", "Failed to submit assignment", "error");
    },
  });

  // Teaching evaluation report mutation
  const terMutation = useMutation({
    mutationFn: async (data) => {
      await axiosSecure.post("/feedback", data);
    },
    onSuccess: () => {
      Swal.fire("Submitted ✅", "Evaluation submitted!", "success");
      setShowTERModal(false);
      resetTERForm();
    },
    onError: () => {
      Swal.fire("Error ❌", "Evaluation failed", "error");
    },
  });

  // Handler passed to AssignmentRow
  const onSubmitAssignment = (data) => {
    submissionMutation.mutate({ ...data, classId: id });
  };

  // TER submit
  const onSubmitTER = (data) => {
    terMutation.mutate({ ...data, rating, classId: id });
  };

  if (isLoading) return <Loading />;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4">Class Assignments</h2>

      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Title</th>
            <th>Description</th>
            <th>Deadline</th>
            <th>Submit</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((assignment) => (
            <AssignmentRow
              key={assignment._id}
              assignment={assignment}
              onSubmitAssignment={onSubmitAssignment}
            />
          ))}
        </tbody>
      </table>

      <div className="mt-10">
        <button
          onClick={() => setShowTERModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Teaching Evaluation Report 📝
        </button>
      </div>

      {showTERModal && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h3 className="text-xl font-semibold mb-4">Evaluation Form</h3>
            <form onSubmit={handleTERSubmit(onSubmitTER)} className="space-y-4">
              <textarea
                {...terRegister("description", { required: true })}
                placeholder="Your feedback"
                className="w-full border rounded p-2"
              ></textarea>
              {terErrors.description && (
                <p className="text-red-500 text-sm">Description required</p>
              )}
              <input
                type="hidden"
                defaultValue={user.email}
                {...terRegister("email")}
              />

              <div>
                <label className="text-sm font-medium">Rating (1–5)</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full border p-2 rounded"
                >
                  <option value="">Select rating</option>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Send Evaluation
                </button>
                <button
                  type="button"
                  onClick={() => setShowTERModal(false)}
                  className="text-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyEnrollClassDetails;
