import { Navigate } from "react-router-dom";
import { useAuth } from "./authentication/AuthContext";

const ProtectedRoute = ({ children }: any) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null; // or spinner
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;