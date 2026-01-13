import { Navigate } from "react-router-dom";
import authStore from "../Store/authStore";

export default function ProtectedRoute({ children, role }) {
  const { user } = authStore();

  if (!user) return <Navigate to="/login" />;

  if (role && user.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}
