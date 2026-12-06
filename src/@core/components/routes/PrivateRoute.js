import { Suspense } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Spinner from "../spinner/Loading-spinner";

const PrivateRoute = ({ children, allowedRoles = ["admin", "superadmin"] }) => {
  const { token, roles } = useSelector((state) => state.auth);

  console.log("PrivateRoute:", {
    hasToken: !!token,
    roles,
    allowedRoles,
  });

  if (
    !token ||
    !roles.some((role) => ["admin", "teacher", "superadmin"].includes(role))
  ) {
    return <Navigate to="/login" replace />;
  }

  const hasAccess = roles.some((role) => allowedRoles.includes(role));

  if (!hasAccess) {
    return <Navigate to="/" replace />;
  }

  return (
    <Suspense fallback={<Spinner className="content-loader" />}>
      {children}
    </Suspense>
  );
};

export default PrivateRoute;
