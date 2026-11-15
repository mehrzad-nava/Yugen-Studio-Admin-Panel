// ** React Imports
import { Suspense } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// ** Utils

const PublicRoute = ({ children, route }) => {
  if (route) {
    const token = useSelector((state) => state.auth.token);

    if (token && route?.meta?.restricted) {
      return <Navigate to="/" replace />;
    }
  }

  return <Suspense fallback={null}>{children}</Suspense>;
};

export default PublicRoute;
