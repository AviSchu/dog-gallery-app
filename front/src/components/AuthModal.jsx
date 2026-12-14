import { useState } from "react";
import { loginUser, signupUser, changePassword } from "../utils/api";

const MODAL_TITLES = {
    login: "Login",
    signup: "Create Account",
    password: "Change Password",
};

function AuthModal({ mode, currentUser, onClose, onSwitchMode, onAuthSuccess }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setError("");
        setSuccess("");

        try {
            if (mode === "password") {
                if (!oldPassword || !newPassword || !confirmPassword) {
                    setError("Please fill in all password fields.");
                    return;
                }
                if (newPassword !== confirmPassword) {
                    setError("New passwords do not match.");
                    return;
                }
                setLoading(true);
                await changePassword(currentUser.username, oldPassword, newPassword);
                setOldPassword("");
                setNewPassword("");
                setConfirmPassword("");
                setSuccess("Password updated successfully!");
                return;
            }

            const trimmedUsername = username.trim();
            if (!trimmedUsername || !password) {
                setError("Please enter both username and password.");
                return;
            }

            setLoading(true);
            const user = mode === "login"
                ? await loginUser(trimmedUsername, password)
                : await signupUser(trimmedUsername, password);

            onAuthSuccess(user);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="modal-backdrop"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="auth-modal">
                <div className="auth-modal-header">
                    <h2>{MODAL_TITLES[mode]}</h2>
                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {mode === "password" ? (
                        <>
                            <p className="auth-subtitle">
                                Updating password for <strong>{currentUser.username}</strong>
                            </p>
                            <input
                                type="password"
                                className="auth-field"
                                placeholder="Current password"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                                autoFocus
                            />
                            <input
                                type="password"
                                className="auth-field"
                                placeholder="New password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                            <input
                                type="password"
                                className="auth-field"
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </>
                    ) : (
                        <>
                            <input
                                type="text"
                                className="auth-field"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoFocus
                            />
                            <input
                                type="password"
                                className="auth-field"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </>
                    )}

                    {error && <p className="auth-feedback error">{error}</p>}
                    {success && <p className="auth-feedback success">{success}</p>}

                    <button
                        type="submit"
                        className="button active auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Please wait..." : MODAL_TITLES[mode]}
                    </button>
                </form>

                {mode !== "password" && (
                    <p className="auth-switch">
                        {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            className="auth-switch-link"
                            onClick={() => onSwitchMode(mode === "login" ? "signup" : "login")}
                        >
                            {mode === "login" ? "Sign Up" : "Login"}
                        </button>
                    </p>
                )}
            </div>
        </div>
    );
}

export default AuthModal;
