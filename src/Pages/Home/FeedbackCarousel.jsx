import { useQuery } from "@tanstack/react-query";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const FeedbackCarousel = () => {
  const axiosSecure = useAxiosSecure();
  const {user} = useAuth(); 
  const { data: feedbacks = [], isLoading } = useQuery({
    queryKey: ["feedbacks"],
    queryFn: async () => {
      const res = await axiosSecure.get("/feedbacks");
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center">Loading feedbacks...</p>;

  return (
    <div className="max-w-4xl mx-auto py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary">What Students Say 💬</h2>

      <Carousel
        showThumbs={false}
        showStatus={false}
        infiniteLoop
        autoPlay
        interval={4000}
        transitionTime={700}
        stopOnHover
        // dynamicHeight
      >
        {feedbacks.map((fb) => (
  <div
    key={fb._id}
    className="bg-white rounded-xl shadow-lg px-6 py-8 flex flex-col items-center max-w-lg mx-auto text-center border"
  >
    {/* <img
      src={user?.photoURL || "/default-avatar.png"}
      alt="User"
      className="w-20 h-20 rounded-full border-4 border-primary object-cover mb-4"
    /> */}
    <p className="text-sm text-gray-500 italic mb-2">
      For Class: <span className="font-medium text-gray-700">{fb.title}</span>
    </p>
    <h3 className="text-base font-bold text-gray-800 mb-1">Class by : {fb.teacherName}</h3>
    <p className="text-gray-600 text-base mb-3 px-2">“{fb.description}”</p>
    <div className="text-yellow-500 text-lg">
      {"⭐".repeat(fb.rating)}{" "}
      <span className="text-sm text-gray-400 ml-1">({fb.rating}/5)</span>
    </div>
    <p className="text-xs">{fb.email}</p>
  </div>
))}

      </Carousel>
    </div>
  );
};

export default FeedbackCarousel;
