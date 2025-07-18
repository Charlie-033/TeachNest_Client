;
import useUserRole from '../Hooks/useUserRole';
import { Navigate, useLocation } from 'react-router';

const AdminRoute = ({children}) => {
    const {user, loading} = useAuth();
    const {role, isRoleLoading} = useUserRole();
    const location = useLocation()
    if(loading || isRoleLoading) {
        return <span className='loading loading-bars loading-xl flex justify-center items-center'></span>
    }

    if(!user || role !== "admin"){
        return <Navigate to={'/forbidden'} state={{from: location}}/>
    }
    return children;
};

export default AdminRoute;