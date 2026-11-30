
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { loginUser } from "../utils/api";

function NavBar({ currentUser, setCurrentUser, setSelectedUser }) {
    const [userName, setUserName] = useState('');

    const login = async () => {
        try {
            if (!userName.trim()) {
                alert('please enter a username');
                return;
            }

            const user = await loginUser(userName);

            setCurrentUser(user);
            setUserName('');
        }
        catch (err) {
            console.log("Login error:", err);
            alert(err.message);
        }
    };

    const logout = () => {
        setCurrentUser(null);
    };

    return (
        <header className="site-header">
            <nav className="main-nav">
                <NavLink to="/" className="button">Home</NavLink>
                <NavLink to="/gallery" className="button">Gallery</NavLink>
                <NavLink to="/favorites" className="button">Favorites</NavLink>
                <NavLink to="/users" className="button">Users</NavLink>

                {currentUser && (
                    <div className="user-menu">
                        <NavLink
                            to={`/users/${currentUser._id}`}
                            className="button"
                            onClick={() => setSelectedUser(currentUser)}
                        >
                            User Profile
                        </NavLink>

                        {currentUser.profilePicture ? (
                            <img
                                src={currentUser.profilePicture}
                                alt="Profile"
                                className="navbar-profile-picture"
                            />
                        ) : (
                        <div className="navbar-profile-placeholder">
                            {currentUser.username.charAt(0).toUpperCase()}
                        </div>
                        )}

                        <button className="button" onClick={logout}>
                            LogOut
                        </button>
                    </div>
                )}
            </nav>

            <nav className="auth-nav">
                {!currentUser && (
                    <div>
                        <input
                            className="login-input"
                            value={userName}
                            placeholder="enter a userName"
                            onChange={(e) => setUserName(e.target.value)}
                        />

                        <button className="button login-button" onClick={login}>
                            Login
                        </button>
                    </div>
                )}
            </nav>
        </header>
    );
}

export default NavBar;
