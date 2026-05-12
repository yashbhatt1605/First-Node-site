import useAuth from "../hooks/useAuth";

const Profile = () => {

    const { user } = useAuth();

    return (
        <div className="page-content">

            <h1 className="page-title">Profile</h1>

            <div className="profile-card">

                <div className="profile-top">
                    <div className="profile-avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2>{user?.name}</h2>
                        <p>{user?.email}</p>
                    </div>
                </div>

                <div className="profile-info">

                    <div className="info-box">
                        <h4>Username</h4>
                        <p>{user?.name}</p>
                    </div>

                    <div className="info-box">
                        <h4>Email</h4>
                        <p>{user?.email}</p>
                    </div>

                    <div className="info-box">
                        <h4>Role</h4>
                        <p>User</p>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;