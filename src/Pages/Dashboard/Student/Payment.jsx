import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckOut from './CheckOut';
import { useParams } from 'react-router';


const stripePromise = loadStripe(import.meta.env.VITE_PAYMENT_PUBLIC_KEY);
const Payment = () => {
    const { id } = useParams();
    return (
        <Elements stripe={stripePromise}>
            <CheckOut classId={id}/>
        </Elements>
    );
};

export default Payment;