
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (form.name && form.email && form.password.length >= 6) {
            alert("Signup successful (dummy)");
            setForm({ name: "", email: "", password: "" });
            setSubmitted(false);
        }
    };

    return (
        <div className="container mt-5 d-flex justify-content-center">
            <div
                className="p-4 rounded shadow"
                style={{ maxWidth: "450px", width: "100%", backgroundColor: "#a7e3e3" }}
            >
                <h3 className="text-center mb-4">Create Account</h3>

                <form onSubmit={handleSubmit}>
                    {/* Full Name */}
                    <label className="form-label">Full Name</label>
                    <div className="input-group mb-2">
                        <span className="input-group-text">
                            <i className="bi bi-person-fill"></i>
                        </span>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Enter full name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>
                    {submitted && !form.name && (
                        <small className="text-danger">Name is required</small>
                    )}

                    {/* Email */}
                    <label className="form-label mt-3">Email</label>
                    <div className="input-group mb-2">
                        <span className="input-group-text">
                            <i className="bi bi-envelope-fill"></i>
                        </span>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>
                    {submitted && !form.email && (
                        <small className="text-danger">Email is required</small>
                    )}

                    {/* Password */}
                    <label className="form-label mt-3">Password</label>
                    <div className="input-group mb-2">
                        <span className="input-group-text">
                            <i className="bi bi-lock-fill"></i>
                        </span>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>
                    {submitted && form.password.length < 6 && (
                        <small className="text-danger">
                            Password must be at least 6 characters
                        </small>
                    )}

                    <button className="btn btn-primary w-100 mt-4">
                        <i className="bi bi-person-plus-fill me-2"></i>
                        Sign Up
                    </button>
                </form>

                <p className="text-center mt-3">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}
