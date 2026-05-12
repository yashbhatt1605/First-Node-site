import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const logoutHandler = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="navbar">
            <h3>Dashboard</h3>

            <button
                className="logout-btn"
                onClick={logoutHandler}
            >
                Logout
            </button>
        </div>
    );
};

export default Navbar;