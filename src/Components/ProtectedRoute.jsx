import { Navigate, useNavigate ,} from "react-router";
import { isAuthenticated } from "../utils/auth";
import { useEffect } from "react";
export default function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]); // ✅ Only run when navigate changes

  // If not authenticated, you can also short-circuit rendering
  if (!isAuthenticated()) {
    return null; // Prevent dashboard flicker before redirect
  }

  return children;
}