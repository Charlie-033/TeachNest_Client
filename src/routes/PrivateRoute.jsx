import { Navigate, useLocation } from 'react-router';
import useAuth from '../hooks/useAuth';
import Loading from '../Components/UI/Loading';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    // console.log(location)

    if (loading) {
        return <Loading/>;
    }

    if(!user){
        return <Navigate to="/login" state={{ from: location }} replace={true}/>
    }

    return children;
};

export default PrivateRoute;