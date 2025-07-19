import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import Loading from "../Components/UI/Loading";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { role, isRoleLoading } = useRole();
  if (loading || isRoleLoading) {
    return (
      <Loading/>
    );
  }

  if (!user || role !== "admin") {
    return <Navigate to={"/forbidden"} />;
  }
  return children;
};

export default AdminRoute;
