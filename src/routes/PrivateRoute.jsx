import { Navigate, useLocation } from 'react-router';
import useAuth from '../hooks/useAuth';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    // console.log(location)

    if (loading) {
        return <div className='loading loading-spinner loading-xl'></div>;
    }

    if(!user){
        return <Navigate to="/login" state={{ from: location }} replace={true}/>
    }

    return children;
};

export default PrivateRoute;