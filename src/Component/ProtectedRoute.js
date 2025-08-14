import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles, currentUser, children }) => {
  if (!currentUser || !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/unauthorized" />;
  }
  return children;
};

export default ProtectedRoute;