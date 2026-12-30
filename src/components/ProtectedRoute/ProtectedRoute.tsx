import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import useProtectedRoute from "../../Hooks/useProtectedRoute";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useProtectedRoute();
  if (isAuthenticated) {
    return children;
  } else {
    return <Navigate to={"/login"} />;
  }
}
