import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useState } from "react";
import "./checkout.css";
import { useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/UI/Loading";
import useAuth from "../../../hooks/useAuth";

const CheckOut = ({classId}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();
  //   console.log(classId)
  const axiosSecure = useAxiosSecure();

  const { data: classInfo = {}, isPending } = useQuery({
    queryKey: ["class", classId],
    queryFn: async () => {
      const response = await axiosSecure.get(`/class/approved/${classId}`);
      return response.data;
    },
  });

  if (isPending) return <Loading/>;
    // console.log(classInfo);
  const amount = classInfo.price;

  //   Handle submit
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);

    if (!card) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      setError(error.message);
      //   console.log("[Error]", error);
    } else {
      setError("");
      // console.log("[PaymentMethod]", paymentMethod);
    }

    // create payment intent
    const response = await axiosSecure.post("/create-payment-intent", {
      classId,
    });
    // console.log("res form intent", response);

    const { clientSecret } = response.data;
    // console.log(clientSecret);

    // Confirm Payment
    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name: user?.displayName,
          email: user?.email,
        },
      },
    });

    if (result.error) {
      setError(result?.error?.message);
      // console.log(result?.error?.message);
    } else {
      setError("");
      if (result?.paymentIntent?.status === "succeeded") {
        const transactionId = result?.paymentIntent?.id;
        const paymentMethod = result?.paymentIntent?.payment_method_types;
        // console.log(transactionId, paymentMethod)
        // console.log("Payment succeeded!");
        // console.log(result);

        // mark parcel as paid and record payment history
        const paymentData = {
          classId,
          email: user?.email,
          amount,
          paymentMethod,
          transactionId,
        };
        const paymentResponse = await axiosSecure.post(
          "/payments",
          paymentData
        );
        if (paymentResponse.data?.paymentResult?.insertedId) {
          // console.log("Payment successfull");
          Swal.fire({
            title: "Payment Successful!",
            icon: "success",
            html: `<strong>TransactionId<strong/> <code>${transactionId}<code/>`,
            confirmButtonText: "Done",
          });
          //   redirect to my-parcel page
          // navigate("/dashboard/my-courses");
        }
      }
    }
  };

  return (
    <div className="max-w-2xl py-10">
      <form
        onSubmit={handleSubmit}
        className="p-8 border py-10 bg-amber-100 max-w-lg mx-auto"
      >
        <h3>Pay For ClassId : ${classInfo._id}</h3>
        <CardElement
          className=""
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": {
                  color: "#aab7c4",
                },
              },
              invalid: {
                color: "#9e2146",
              },
            },
          }}
        />
        {error && <p className="text-red-500">{error}</p>}
        <div className="flex items-center justify-center">
          <button
            type="submit"
            className="btn btn-primary text-black"
            disabled={!stripe}
          >
            Pay ${amount}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckOut;