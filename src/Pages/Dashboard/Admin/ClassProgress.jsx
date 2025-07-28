import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ClassProgress = () => {
  const { id } = useParams();
  console.log(id)
  const axiosSecure = useAxiosSecure();

  // 1. Get Class Info
  const { data: classData = {} } = useQuery({
    queryKey: ["myClasses", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/classes/admin/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  // 2. Get Assignment Count
  const { data: assignmentCount = 0 } = useQuery({
    queryKey: ["assignmentCount", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/assignments/count/admin/${id}`);
      return res.data.count;
    },
  });

  // 3. Get Submission Count
  const { data: submissionCount = 0 } = useQuery({
    queryKey: ["submissionCount", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/submissions/count/admin/${id}`);
      return res.data.count;
    },
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">📊 Class Progress</h1>

      {/* Class Info Card */}
      <div className="grid md:grid-cols-2 gap-6 mb-8 bg-white shadow p-6 rounded-lg">
        <img
          src={classData.image}
          alt={classData.title}
          className="w-full h-64 object-cover rounded"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-2">{classData.title}</h2>
          <p><strong>Teacher:</strong> {classData.name}</p>
          <p><strong>Email:</strong> {classData.email}</p>
          <p><strong>Price:</strong> ${classData.price}</p>
          <p><strong>Status:</strong> 
            <span className={`ml-2 px-2 py-1 text-white rounded ${
              classData.status === "accepted"
                ? "bg-green-500"
                : classData.status === "rejected"
                ? "bg-red-500"
                : "bg-yellow-500"
            }`}>
              {classData.status}
            </span>
          </p>
          <p className="mt-4"><strong>Description:</strong> {classData.description}</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-100 p-4 rounded text-center">
          <h3 className="text-lg font-semibold">✅ Total Enrollments</h3>
          <p className="text-3xl font-bold">{classData.enrolled || 0}</p>
        </div>
        <div className="bg-green-100 p-4 rounded text-center">
          <h3 className="text-lg font-semibold">📘 Total Assignments</h3>
          <p className="text-3xl font-bold">{assignmentCount}</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded text-center">
          <h3 className="text-lg font-semibold">📝 Total Submissions</h3>
          <p className="text-3xl font-bold">{submissionCount}</p>
        </div>
      </div>
    </div>
  );
};

export default ClassProgress;
