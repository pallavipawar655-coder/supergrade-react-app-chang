import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./login.css";
import DemoForm from "./DemoForm";
import { loginUser, registerUser } from "../api/authApi";

import googleLogo from "../assets/google_logo.png";
import microsoftLogo from "../assets/microsoft.jfif";
import logo from "../assets/Supergrad-Logo.jpg";
import slide1 from "../assets/collexo_slide_1.png";
import slide2 from "../assets/mio_slide_1.gif";
import slide3 from "../assets/pixi_slide_1.png";

const images = [
    slide1,
    slide2,
    slide3
];

function Login(){
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [status, setStatus] = useState({
        loading: false,
        error: "",
        success: false
    });
    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [showRegisterPassword, setShowRegisterPassword] = useState(false);
    const [showRegisterConfirm, setShowRegisterConfirm] = useState(false);
    const [registerStatus, setRegisterStatus] = useState({
        loading: false,
        error: "",
        success: false
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleRegisterChange = (event) => {
        const { name, value } = event.target;
        setRegisterData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus({ loading: true, error: "", success: false });
        try {
            const response = await loginUser(formData);
            localStorage.setItem("supergradeUser", JSON.stringify(response));
            setStatus({ loading: false, error: "", success: true });
            navigate("/");
        } catch (error) {
            setStatus({
                loading: false,
                error: error?.message || "Unable to login.",
                success: false
            });
        }
    };

    const openRegister = () => {
        setRegisterStatus({ loading: false, error: "", success: false });
        setShowRegister(true);
        setShowRegisterPassword(false);
        setShowRegisterConfirm(false);
    };

    const closeRegister = () => {
        setShowRegister(false);
    };

    const handleRegisterSubmit = async (event) => {
        event.preventDefault();
        if (registerData.password !== registerData.confirmPassword) {
            setRegisterStatus({
                loading: false,
                error: "Passwords do not match.",
                success: false
            });
            return;
        }

        setRegisterStatus({ loading: true, error: "", success: false });
        try {
            await registerUser({
                name: registerData.name,
                email: registerData.email,
                password: registerData.password
            });
            setRegisterStatus({ loading: false, error: "", success: true });
            setFormData((prev) => ({ ...prev, email: registerData.email, password: "" }));
            setRegisterData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });
            setTimeout(() => {
                setShowRegister(false);
            }, 700);
        } catch (error) {
            setRegisterStatus({
                loading: false,
                error: error?.message || "Unable to register.",
                success: false
            });
        }
    };

    return(
        <div className="login-container">
            {/* left Side */}
            <div className="left-section">
              
                <div className="image-carousel">
                    <button 
                        className="carousel-arrow left-arrow"
                        onClick={() => setCurrentImageIndex((prev) => prev === 0 ? images.length - 1 : prev - 1)}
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
                        onClick={() => setCurrentImageIndex((prev) => prev === images.length - 1 ? 0 : prev + 1)}
                    >
                        &#10095;
                    </button>
                </div>
                  <h2>Collect, manage, and track fee Payments seamlessly</h2>
                <p>
                    Know how Collexo, a unifief suite for fee collection and Payments, can help automate processes.
                </p>
                <button className="demo-btn" onClick={() => setShowForm(true)}>Schedule a Demo</button>
                {showForm && <DemoForm closeForm={() => setShowForm(false)} />}
            </div>
            {/* Right Side */}
            <div className="right-section">
                <div className="login-box auth-card">
                    <div className="auth-brand">
                        <img
                            src={logo}
                            alt="Supergrads logo"
                            className="auth-logo"
                        />
                        <p className="auth-subtitle">Welcome back. Sign in to continue.</p>
                    </div>
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <label className="auth-label" htmlFor="login-email">Email</label>
                        <input
                            id="login-email"
                            className="auth-input"
                            type="email"
                            name="email"
                            placeholder="Enter Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label className="auth-label" htmlFor="login-password">Password</label>
                        <div className="auth-input-wrap">
                            <input
                                id="login-password"
                                className="auth-input"
                                type={showLoginPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter Your Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <button
                                className="auth-toggle"
                                type="button"
                                onClick={() => setShowLoginPassword((prev) => !prev)}
                                aria-label={showLoginPassword ? "Hide password" : "Show password"}
                            >
                                {showLoginPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>

                        <div className="auth-links">
                            <button className="auth-link" type="button">Sign In with OTP</button>
                            <button className="auth-link" type="button">Forget Password?</button>
                        </div>
                        <button className="auth-btn primary" type="submit" disabled={status.loading}>
                            {status.loading ? "Signing In..." : "Sign In"}
                        </button>
                        {status.success && (
                            <p className="auth-status success">Login successful.</p>
                        )}
                        {status.error && (
                            <p className="auth-status error">{status.error}</p>
                        )}
                    </form>
                    <p className="auth-footer">
                        Don&apos;t have an account?{" "}
                        <button className="auth-link inline" type="button" onClick={openRegister}>
                            Create one
                        </button>
                    </p>
                    <div className="auth-divider">
                        <span>OR Sign in Using</span>
                    </div>
                    <div className="auth-social">
                        <a href="https://accounts.google.com" target="_blank" rel="noopener noreferrer" className="social-link">
                            <img src={googleLogo} alt="Google" className="social-icon" />
                        </a>
                        <a href="https://login.microsoftonline.com" target="_blank" rel="noopener noreferrer" className="social-link">
                            <img src={microsoftLogo} alt="Microsoft" className="social-icon" />
                        </a>
                    </div>
                </div>
            </div>

            {showRegister && (
                <div className="auth-modal" role="dialog" aria-modal="true">
                    <div className="auth-modal-card">
                        <button className="auth-modal-close" type="button" onClick={closeRegister}>
                            X
                        </button>
                        <div className="auth-modal-left">
                            <img src={logo} alt="Supergrads" className="auth-modal-logo" />
                            <h2>You&apos;re off to a great start.</h2>
                            <p>Fill in these details and your account will be ready in minutes.</p>
                            <div className="auth-modal-highlight">
                                Build, manage, and scale with Supergrade.
                            </div>
                        </div>
                        <div className="auth-modal-right">
                            <h3>Create your account</h3>
                            <form className="auth-modal-form" onSubmit={handleRegisterSubmit}>
                                <label className="auth-label" htmlFor="register-name">Full Name</label>
                                <input
                                    id="register-name"
                                    className="auth-input"
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={registerData.name}
                                    onChange={handleRegisterChange}
                                    required
                                />
                                <label className="auth-label" htmlFor="register-email">Email</label>
                                <input
                                    id="register-email"
                                    className="auth-input"
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={registerData.email}
                                    onChange={handleRegisterChange}
                                    required
                                />
                                <label className="auth-label" htmlFor="register-password">Password</label>
                                <div className="auth-input-wrap">
                                    <input
                                        id="register-password"
                                        className="auth-input"
                                        type={showRegisterPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Create Password"
                                        value={registerData.password}
                                        onChange={handleRegisterChange}
                                        required
                                    />
                                    <button
                                        className="auth-toggle"
                                        type="button"
                                        onClick={() => setShowRegisterPassword((prev) => !prev)}
                                        aria-label={showRegisterPassword ? "Hide password" : "Show password"}
                                    >
                                        {showRegisterPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                                    </button>
                                </div>
                                <label className="auth-label" htmlFor="register-confirm">Confirm Password</label>
                                <div className="auth-input-wrap">
                                    <input
                                        id="register-confirm"
                                        className="auth-input"
                                        type={showRegisterConfirm ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Confirm Password"
                                        value={registerData.confirmPassword}
                                        onChange={handleRegisterChange}
                                        required
                                    />
                                    <button
                                        className="auth-toggle"
                                        type="button"
                                        onClick={() => setShowRegisterConfirm((prev) => !prev)}
                                        aria-label={showRegisterConfirm ? "Hide password" : "Show password"}
                                    >
                                        {showRegisterConfirm ? <Eye size={16} /> : <EyeOff size={16} />}
                                    </button>
                                </div>
                                <button className="auth-btn primary" type="submit" disabled={registerStatus.loading}>
                                    {registerStatus.loading ? "Creating Account..." : "Create Account"}
                                </button>
                                {registerStatus.success && (
                                    <p className="auth-status success">Registration successful. Please sign in.</p>
                                )}
                                {registerStatus.error && (
                                    <p className="auth-status error">{registerStatus.error}</p>
                                )}
                            </form>
                            <p className="auth-footer">
                                Already have an account?{" "}
                                <button className="auth-link inline" type="button" onClick={closeRegister}>
                                    Sign in
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            )}

            </div>
    );
}

export default Login;
