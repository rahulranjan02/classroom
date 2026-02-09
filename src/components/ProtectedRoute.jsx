import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isLoggedIn = document.cookie.includes("connect.sid");

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
