import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";

const AssignmentRow = ({ assignment, onSubmitAssignment }) => {
    const {user} = useAuth()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    onSubmitAssignment(data);
    reset(); 
  };

  return (
    <tr className="text-center">
      <td className="p-2">{assignment.title}</td>
      <td>{assignment.description}</td>
      <td>{new Date(assignment.deadline).toLocaleDateString()}</td>
      <td>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
          <textarea
            {...register("submissionText", { required: true })}
            placeholder="Paste your assignment link or text"
            className="border p-2 rounded w-full"
          ></textarea>
          {errors.file && (
            <p className="text-red-500 text-sm">Submission required</p>
          )}
          <input
            type="hidden"
            defaultValue={assignment._id}
            {...register("assignmentId")}
          />
          <input
            type="hidden"
            defaultValue={user.email}
            {...register("studentEmail")}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Submit
          </button>
        </form>
      </td>
    </tr>
  );
};

export default AssignmentRow;
