import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";

const Layout = ({ children }) => {
    return (
        <div className="app-layout">

            <Sidebar />

            <div className="main-content">
                <Navbar />

                <div className="page-content">
                    {children}
                </div>
            </div>

        </div>
    );
};

export default Layout;