import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, roles = [] }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="p-4">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  if (
    roles.length > 0 &&
    (!user.role_name || !roles.includes(user.role_name))
  ) {
    return (
      <div className="p-6 text-error">
        Forbidden — you don't have permission
      </div>
    );
  }

  return children;
}
