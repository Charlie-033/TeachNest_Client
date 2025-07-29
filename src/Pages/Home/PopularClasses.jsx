import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/UI/Loading";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const PopularClasses = () => {
  const axiosPublic = useAxiosSecure();

  const { data: popularClasses = [], isLoading } = useQuery({
    queryKey: ["popularClasses"],
    queryFn: async () => {
      const res = await axiosPublic.get("/sort/popular-class");
      return res.data;
    },
  });

  if (isLoading) return <Loading/>;

  return (
    <section className="py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">🔥 Popular Classes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularClasses.map((cls) => (
          <div
            key={cls._id}
            className="bg-white shadow-md rounded-xl overflow-hidden border hover:shadow-lg transition"
          >
            <img src={cls.image} alt={cls.title} className="h-48 w-full object-cover" />
            <div className="p-4 space-y-2">
              <h3 className="text-xl font-semibold">{cls.title}</h3>
              <p className="text-gray-500">{cls.description?.slice(0, 60)}...</p>
              <p className="text-sm text-gray-600">👤 Instructor: {cls.name}</p>
              <p className="text-sm text-gray-600">🎓 Enrolled: {cls.enrolled || 0}</p>
              <p className="text-sm text-green-600 font-bold">${cls.price}</p>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default PopularClasses;
