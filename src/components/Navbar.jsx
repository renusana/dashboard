// Navigation Page

import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import cryptologo from "../assets/images/cryptologo.jpg";
import "./Navbar.css";

export default function Navbar() {
    const { dark, setDark } = useContext(ThemeContext);

    return (
        <nav
            className="navbar navbar-expand-lg px-4"
            style={{
                background: dark
                    ? "linear-gradient(90deg, #e3f2fd, #bbdefb)"
                    : "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
            }}
        >
            {/* Brand */}
            <Link className="navbar-brand d-flex align-items-center gap-2" to="/dashboard">
                <img
                    src={cryptologo}
                    alt="CryptoDash"
                    width="40"
                    height="40"
                    className="rounded-circle"
                />
                <span className={dark ? "text-dark fw-bold fst-italic" : "text-white fw-bold fst-italic"}>
                    CryptoDash
                </span>
            </Link>

            {/* Hamburger Button */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarContent"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Collapsible Content */}
            <div className="collapse navbar-collapse" id="navbarContent">
                <div className="ms-auto d-flex flex-column flex-lg-row align-items-lg-center gap-3 mt-3 mt-lg-0">

                    <Link className={`nav-link ${dark ? "text-dark" : "text-white"}`} to="/market">
                        Market
                    </Link>

                    <Link className={`nav-link ${dark ? "text-dark" : "text-white"}`} to="/portfolio">
                        Portfolio
                    </Link>

                    <Link className={`nav-link ${dark ? "text-dark" : "text-white"}`} to="/settings">
                        Settings
                    </Link>

                    <Link
                        to="/login"
                        className={`btn btn-sm ${dark ? "btn-outline-dark" : "btn-outline-light"} rounded-5`}
                    >
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className={`btn btn-sm ${dark ? "btn-dark" : "btn-light"} rounded-5`}
                    >
                        Sign Up
                    </Link>

                    <button
                        className="btn btn-sm btn-outline-light rounded-5"
                        onClick={() => setDark(!dark)}
                    >
                        {dark ? "☀️ Light" : "🌙 Dark"}
                    </button>

                </div>
            </div>
        </nav>
    );
}
