import "./App.css";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthProvider from "./context/AuthContext";
import useAuth from "./hooks/useAuth";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Income from "./pages/Income";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Components (optional but recommended)
import Navbar from "./component/Navbar";
import Sidebar from "./component/Sidebar";

// 🔐 Private Route
const PrivateRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("user"));

    return user ? children : <Navigate to="/" />;
};

// 🔓 Public Route (prevent logged-in users from seeing login)
const PublicRoute = ({ children }) => {
    const { user } = useAuth();
    return !user ? children : <Navigate to="/dashboard" replace />;
};

// 📦 Layout (for protected pages)
const Layout = ({ children }) => {
    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                {children}
            </div>
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    {/* PUBLIC ROUTES */}
                    <Route
                        path="/"
                        element={
                            <PublicRoute>
                                <Login />
                            </PublicRoute>
                        }
                    />

                    <Route
                        path="/register"
                        element={
                            <PublicRoute>
                                <Register />
                            </PublicRoute>
                        }
                    />

                    {/* PRIVATE ROUTES WITH LAYOUT */}
                    <Route
                        path="/dashboard"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Dashboard />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/expenses"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Expenses />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/income"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Income />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/reports"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Reports />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/profile"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Profile />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    {/* 404 */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;