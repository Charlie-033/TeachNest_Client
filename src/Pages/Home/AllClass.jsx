import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loading from "../../Components/UI/Loading";

const AllClass = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const { data: approvedClasses = [], isLoading } = useQuery({
    queryKey: ["approvedClasses"],
    queryFn: async () => {
      const res = await axiosSecure.get("/class/approved");
      return res.data;
    },
  });

  if (isLoading) {
    return <Loading/>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">🎓 All Approved Classes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {approvedClasses.map((cls) => (
          <div key={cls._id} className="bg-white shadow-md rounded-lg p-4">
            <img
              src={cls.image}
              alt={cls.title}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-xl font-semibold mt-3">{cls.title}</h2>
            <p className="text-gray-700 mb-1"><strong>Teacher:</strong> {cls.name}</p>
            <p className="text-gray-700 mb-1"><strong>Price:</strong> ${cls.price}</p>
            <p className="text-gray-600 text-sm mb-2">
              {cls.description?.length > 80
                ? cls.description.slice(0, 80) + "..."
                : cls.description}
            </p>
            <p className="text-sm text-gray-500 mb-3">📊 Enrolled: {cls.enrolled || 0}</p>
            <button
              onClick={() => navigate(`/class/${cls._id}`)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded cursor-pointer"
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllClass;
