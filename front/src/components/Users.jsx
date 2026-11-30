import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { getUsers } from "../utils/api";

function Users({ setSelectedUser }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const allUsersList = async () => {
            try {
                const data = await getUsers();
                setUsers(data)
            } catch(err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        allUsersList()
    }, []);

    if (loading) {
        return <p className="page-message">Loading users...</p>;
    }
    if (error) {
        return <p className="page-message">Error: {error}</p>;
    }

    return (
        <div className="users-page">
            <h1 className="text">Users</h1>

            {users.length === 0 && (
                <p className="page-message">No users found.</p>
            )}

            <div className="users-grid">
                {users.map((user) => (
                    <NavLink
                        key={user._id}
                        to={`/users/${user._id}`}
                        className="user-card"
                        onClick={() => setSelectedUser(user)}
                    >
                        {user.profilePicture ? (
                            <img
                                src={user.profilePicture}
                                alt={user.username}
                                className="user-avatar"
                            />
                        ) : (
                            <div className="user-avatar-placeholder">
                                {user.username[0]?.toUpperCase()}
                            </div>
                        )}
                        <span className="user-name">{user.username}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
}

export default Users;
