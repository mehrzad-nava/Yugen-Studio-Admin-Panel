import { Suspense } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children, route }) => {
  const { token, roles } = useSelector((state) => state.auth);

  const hasAccess = roles.some((role) =>
    ["admin", "teacher", "superadmin"].includes(role),
  );

  if (token && hasAccess && route?.meta?.restricted) {
    return <Navigate to="/" replace />;
  }

  return <Suspense fallback={null}>{children}</Suspense>;
};

export default PublicRoute;
