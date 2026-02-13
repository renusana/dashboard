// footer page

import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import cryptologo from "../assets/images/cryptologo.jpg";

export default function Footer() {
    const { dark } = useContext(ThemeContext);

    return (
        <footer
            className="mt-5"
            style={{
                background: dark
                    ? "linear-gradient(90deg, #e3f2fd, #bbdefb)"
                    : "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
                color: dark ? "#212529" : "#fff",
            }}
        >
            <div className="container py-4">
                <div className="row align-items-center">

                    {/* Brand */}
                    <div className="col-md-6 d-flex align-items-center gap-3">
                        <img
                            src={cryptologo}
                            alt="CryptoDash"
                            width="40"
                            height="40"
                            className="rounded-circle"
                        />
                        <div>
                            <h5 className="mb-1">CryptoDash</h5>
                            <p className="small mb-0">
                                Track crypto prices, portfolio performance, and market trends
                                in one simple dashboard.
                            </p>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="col-md-6 text-md-end mt-3 mt-md-0">
                        <p className="mb-1">Market • Portfolio • Settings</p>
                        <small>© 2026 CryptoDash. All rights reserved.</small>
                    </div>

                </div>
            </div>
        </footer>
    );
}
