import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default function ProtectedRoute({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/check-auth`, {
            withCredentials: true
        })
        .then(() => {
            setIsAuthenticated(true);
        })
        .catch(() => {
            setIsAuthenticated(false);
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <p>Checking authentication...</p>;
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
}