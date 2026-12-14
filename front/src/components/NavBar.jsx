import { useState } from "react";
import { NavLink } from "react-router-dom";
import AuthModal from "./AuthModal";

function NavBar({ currentUser, setCurrentUser, setSelectedUser }) {
    const [authMode, setAuthMode] = useState(null);

    const logout = () => {
        setCurrentUser(null);
        setAuthMode(null);
    };

    return (
        <>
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

                            <button
                                className="button"
                                onClick={() => setAuthMode("password")}
                            >
                                Change Password
                            </button>

                            <button className="button" onClick={logout}>
                                LogOut
                            </button>
                        </div>
                    )}
                </nav>

                <nav className="auth-nav">
                    {!currentUser && (
                        <>
                            <button
                                className="button login-button"
                                onClick={() => setAuthMode("login")}
                            >
                                Login
                            </button>
                            <button
                                className="button active"
                                onClick={() => setAuthMode("signup")}
                            >
                                Sign Up
                            </button>
                        </>
                    )}
                </nav>
            </header>

            {authMode && (
                <AuthModal
                    key={authMode}
                    mode={authMode}
                    currentUser={currentUser}
                    onClose={() => setAuthMode(null)}
                    onSwitchMode={setAuthMode}
                    onAuthSuccess={(user) => setCurrentUser(user)}
                />
            )}
        </>
    );
}

export default NavBar;
