import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import useAuthRoute from "../../Hooks/useAuthRoute";

export default function AuthRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthRoute();
  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  } else {
    return children;
  }
}
