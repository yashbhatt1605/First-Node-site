import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <div className="sidebar">
            <h2>Expense Tracker</h2>

            <Link to="/dashboard">Dashboard</Link>
            <Link to="/expenses">Expenses</Link>
            <Link to="/income">Income</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/profile">Profile</Link>
        </div>
    );
};

export default Sidebar;