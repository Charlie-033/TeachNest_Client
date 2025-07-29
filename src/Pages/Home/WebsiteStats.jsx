import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const WebsiteStats = () => {
  const axiosSecure = useAxiosSecure();

  const { data: stats = {}, isLoading } = useQuery({
    queryKey: ["websiteStats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/website-stats");
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center">Loading stats...</p>;

  const { totalUsers, totalClasses, totalEnrollments } = stats;

  return (
    <section className="py-16 px-6 lg:px-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          📊 Platform Statistics
        </h2>
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
      {/* Left: Stats */}
      <div className="space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white shadow-lg rounded-xl p-6 text-center border-l-4 border-blue-500">
            <h3 className="text-2xl font-bold text-blue-600">{totalUsers}</h3>
            <p className="text-gray-600 mt-1">Total Users</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 text-center border-l-4 border-green-500">
            <h3 className="text-2xl font-bold text-green-600">{totalClasses}</h3>
            <p className="text-gray-600 mt-1">Total Classes</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 text-center border-l-4 border-purple-500 sm:col-span-2">
            <h3 className="text-2xl font-bold text-purple-600">{totalEnrollments}</h3>
            <p className="text-gray-600 mt-1">Total Enrollments</p>
          </div>
        </div>
      </div>

      {/* Right: Illustration */}
      <div className="flex justify-center">
        <img
          src={'https://i.ibb.co/Lz420G97/website-checker-tools.jpg'}
          alt="Site statistics"
          className="w-full max-w-md object-contain"
        />
      </div>
    </div>
    </section>
  );
};

export default WebsiteStats;
