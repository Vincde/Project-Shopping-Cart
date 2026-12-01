import App from "./App";
import ErrorPage from "./components/errorPage/ErrorPage";
import { Navigate } from "react-router";

const routes = [
    {
        path: "/",
        element: <Navigate to="/home" replace />,
        errorElement: <ErrorPage />
    },
    {
        path: "/:location",
        element: <App></App>,
        errorElement: <ErrorPage></ErrorPage>
    }
];


export default routes;