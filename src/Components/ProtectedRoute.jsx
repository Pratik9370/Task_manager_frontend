import { Navigate } from "react-router-dom";
import { TaskContext } from "../Contexts/TaskContext";
import { useContext } from "react";

export default function ProtectedRoute({ children }) {
    const context = useContext(TaskContext)
    const { isAuthenticated } = context;

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
