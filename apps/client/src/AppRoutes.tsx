import { lazy, type ReactNode } from "react";
import { Routes, Route } from "react-router";

type path = "/" | "/dashboard" | "/endpoint/new" | "/endpoint/edit" | "*";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const CreateEndpoint = lazy(() => import("./pages/CreateEndpoint"));
const EditEndpoint = lazy(() => import("./pages/EditEndpoint"));
const NotFound = lazy(() => import("./pages/NotFound"));

const routeConfig: Record<path, ReactNode> = {
  "/": <Dashboard />,
  "/dashboard": <Dashboard />,
  "/endpoint/new": <CreateEndpoint />,
  "/endpoint/edit": <EditEndpoint />,
  "*": <NotFound />,
};

const AppRoutes = () => {
  return (
    <Routes>
      {Object.entries(routeConfig).map(([path, element]) => (
        <Route key={path} path={path} element={element} />
      ))}
    </Routes>
  );
};

export default AppRoutes;
