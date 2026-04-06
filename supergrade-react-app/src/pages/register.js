import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./login.css";
import DemoForm from "./DemoForm";
import { registerUser } from "../api/authApi";

import logo from "../assets/Supergrad-Logo.jpg";
import slide1 from "../assets/collexo_slide_1.png";
import slide2 from "../assets/mio_slide_1.gif";
import slide3 from "../assets/pixi_slide_1.png";

const images = [slide1, slide2, slide3];

function Register() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [status, setStatus] = useState({
        loading: false,
        error: "",
        success: false
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setStatus({ loading: false, error: "Passwords do not match.", success: false });
            return;
        }

        setStatus({ loading: true, error: "", success: false });
        try {
            await registerUser({
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            setStatus({ loading: false, error: "", success: true });
            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });
        } catch (error) {
            setStatus({
                loading: false,
                error: error?.message || "Unable to register.",
                success: false
            });
        }
    };

    return (
        <div className="login-container">
            <div className="left-section">
                <div className="image-carousel">
                    <button
                        className="carousel-arrow left-arrow"
                        onClick={() =>
                            setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                        }
                    >
                        &#10094;
                    </button>
                    <img
                        src={images[currentImageIndex]}
                        alt="Feature showcase"
                        className="main-showcase-image"
                    />
                    <button
                        className="carousel-arrow right-arrow"
                        onClick={() =>
                            setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                        }
                    >
                        &#10095;
                    </button>
                </div>
                <h2>Join Supergrade to unlock your full potential</h2>
                <p>
                    Create your account to explore tools, manage your workflows, and grow with confidence.
                </p>
                <button className="demo-btn" onClick={() => setShowForm(true)}>Schedule a Demo</button>
                {showForm && <DemoForm closeForm={() => setShowForm(false)} />}
            </div>

            <div className="right-section">
                <div className="login-box auth-card">
                    <div className="auth-brand">
                        <img
                            src={logo}
                            alt="Supergrade"
                            className="auth-logo"
                        />
                        <p className="auth-subtitle">Create your Supergrade account.</p>
                    </div>
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <input
                            className="auth-input"
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            className="auth-input"
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <div className="auth-input-wrap">
                            <input
                                className="auth-input"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Create Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <button
                                className="auth-toggle"
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>
                        <div className="auth-input-wrap">
                            <input
                                className="auth-input"
                                type={showConfirm ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <button
                                className="auth-toggle"
                                type="button"
                                onClick={() => setShowConfirm((prev) => !prev)}
                                aria-label={showConfirm ? "Hide password" : "Show password"}
                            >
                                {showConfirm ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>
                        <button className="auth-btn primary" type="submit" disabled={status.loading}>
                            {status.loading ? "Creating Account..." : "Create Account"}
                        </button>
                        {status.success && (
                            <p className="auth-status success">Registration successful. You can log in now.</p>
                        )}
                        {status.error && (
                            <p className="auth-status error">{status.error}</p>
                        )}
                    </form>
                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;
