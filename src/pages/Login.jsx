// Login page

import { useState } from "react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (email && password.length >= 6) {
            alert("Login Successful");
        }
    };

    return (
        <div className="d-flex flex-column min-vh-100">
            {/* Login Center */}
            <div className="flex-grow-1 d-flex justify-content-center align-items-center">
                <div
                    className="p-5 rounded-4 shadow"
                    style={{
                        maxWidth: "400px",
                        width: "100%",
                        backgroundColor: "#9bcddc",
                    }}
                >
                    <h3 className="mb-4 text-center">Login</h3>

                    <form onSubmit={handleSubmit}>
                        {/* Email */}
                        <label className="form-label">Email</label>
                        <div className="input-group mb-2">
                            <span className="input-group-text">
                                <i className="bi bi-envelope-fill"></i>
                            </span>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        {submitted && !email && (
                            <small className="text-danger">Email required</small>
                        )}

                        {/* Password */}
                        <label className="form-label mt-3">Password</label>
                        <div className="input-group mb-2">
                            <span className="input-group-text">
                                <i className="bi bi-lock-fill"></i>
                            </span>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {submitted && password.length < 6 && (
                            <small className="text-danger">
                                Minimum 6 characters
                            </small>
                        )}

                        <button className="btn btn-primary w-100 mt-4">
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Login
                        </button>
                    </form>
                </div>
            </div>

            {/* Footer (pushes to bottom naturally) */}
            {/* <Footer /> */}
        </div>
    );
}
