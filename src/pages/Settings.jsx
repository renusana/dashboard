// Settings page

import { useState } from "react";

export default function Settings() {
    const [name, setName] = useState("User");
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="container mt-4" style={{ maxWidth: "700px" }}>
            <h3 className="mb-4">Settings</h3>

            {/* Profile Section */}
            <div className="card p-3 mb-3 shadow-sm">
                <h6 className="mb-2">👤 Profile</h6>
                <label className="form-label">Name</label>
                <input
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <small className="text-muted mt-1 d-block">
                    Display name: {name}
                </small>
            </div>

            {/* Theme Section */}
            <div className="card p-3 mb-3 shadow-sm">
                <h6 className="mb-2">🎨 Theme</h6>
                <button
                    className={`btn ${darkMode ? "btn-dark" : "btn-secondary"}`}
                    onClick={() => setDarkMode(!darkMode)}
                >
                    {darkMode ? "Dark Mode Enabled" : "Enable Dark Mode"}
                </button>
            </div>

            {/* Notifications */}
            <div className="card p-3 mb-3 shadow-sm">
                <h6 className="mb-2">🔔 Notifications</h6>
                <div className="form-check form-switch">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        checked={notifications}
                        onChange={() => setNotifications(!notifications)}
                    />
                    <label className="form-check-label">
                        {notifications ? "Notifications On" : "Notifications Off"}
                    </label>
                </div>
            </div>

            {/* Security */}
            <div className="card p-3 shadow-sm">
                <h6 className="mb-2">🔒 Security</h6>
                <button
                    className="btn btn-outline-primary mb-2"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    Change Password
                </button>

                {showPassword && (
                    <input
                        type="password"
                        className="form-control"
                        placeholder="New password"
                    />
                )}
            </div>
        </div>
    );
}
