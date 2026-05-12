import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
const Register = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Handle input change
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!form.name || !form.email || !form.password) {
            alert("All fields are required");
            return;
        }

        try {
            setLoading(true);

            const res = await registerUser(form);

            console.log("REGISTER SUCCESS:", res);

            // ✅ Save user + token
            localStorage.setItem("user", JSON.stringify(res));

            alert("Registration successful 🎉");

            // ✅ Redirect to dashboard
            navigate("/dashboard");

        } catch (err) {
            console.error("REGISTER ERROR:", err.response?.data || err.message);

            alert(
                err.response?.data?.message ||
                "Registration failed. Check backend."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={handleSubmit}>
                <h2>Create Account</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>

                <p>
                    Already have an account?{" "}
                    <Link to="/">Login</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;