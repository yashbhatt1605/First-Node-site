const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="card">
            <h1>Dashboard</h1>

            <p>Welcome {user?.name}</p>
        </div>
    );
};

export default Dashboard;