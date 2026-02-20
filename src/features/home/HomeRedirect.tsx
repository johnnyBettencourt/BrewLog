import { Navigate } from "react-router-dom";

export const HomeRedirect = () => {
  return <Navigate to="/brew/new" replace />;
};
