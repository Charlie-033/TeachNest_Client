import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/UI/Loading";

const MyEnroll = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  // Fetch enrolled classes
  const { data: enrolledClasses = [], isLoading } = useQuery({
    queryKey: ["enrolledClasses", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get("/enrolled-classes", {
        params: { email: user.email },
      });
      return res.data;
    },
  });

  if (isLoading) return <Loading/>;

  if (enrolledClasses.length === 0)
    return (
      <div className="text-center mt-20 text-gray-500">No enrolled classes yet.</div>
    );

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {enrolledClasses.map((cls) => (
        <div
          key={cls._id}
          className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition duration-300"
        >
          <img
            src={cls.image}
            alt={cls.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold mb-2">{cls.title}</h2>
            <p className="text-gray-600 mb-3">
              <span className="font-medium">Teacher:</span> {cls.name}
            </p>
            <button
              onClick={() => navigate(`/dashboard/enrolled-classes/${cls._id}`)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-all"
            >
              Continue ▶
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyEnroll;
