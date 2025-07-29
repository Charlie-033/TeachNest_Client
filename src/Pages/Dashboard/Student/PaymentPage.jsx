import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../../Components/UI/Loading";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const {user} = useAuth()

  const { data: classData, isLoading } = useQuery({
    queryKey: ["classDetails", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await axiosSecure.get(`/classes/${id}`);
      return res.data;
    },
  });

  const { data: isPaid = false, isLoading: statusLoading } = useQuery({
  queryKey: ["paymentStatus", user?.email, id],
  enabled: !!user?.email && !!id,
  queryFn: async () => {
    const res = await axiosSecure.get(`/payments/status`, {
      params: { email: user.email, classId: id },
    });
    return res.data?.paid || false;
  },
});
  

  if (isLoading || statusLoading) return <Loading/>;

  if (!classData) return <p className="text-center mt-10 text-red-500">Class not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded">
      <img
        src={classData.image}
        alt={classData.title}
        className="w-full h-64 object-cover rounded"
      />

      <h1 className="text-3xl font-bold mt-4">{classData.title}</h1>
      <p className="text-gray-600 mt-2">
        <strong>Instructor:</strong> {classData.name}
      </p>
      <p className="text-gray-600 mt-1">
        <strong>Email:</strong> {classData.email}
      </p>
      <p className="text-gray-600 mt-1">
        <strong>Price:</strong> ${classData.price}
      </p>
      <p className="text-gray-600 mt-1">
        <strong>Status:</strong> {classData.status}
      </p>
      <p className="text-gray-700 mt-4">{classData.description}</p>

      <button
        disabled={isPaid}
        onClick={() => navigate(`/dashboard/payment/${classData._id}`)}
        className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded cursor-pointer"
      >
        {isPaid ? 'Paid✅' : 'Pay Now 💳'}
      </button>
    </div>
  );
};

export default PaymentPage;
