import React, { useState } from "react";
import "./DemoForm.css";
import logo from "../assets/Supergrad-Logo.jpg"
import { submitLead } from "../api/leadApi";

function DemoForm({closeForm}){
    const [status, setStatus] = useState({
        loading: false,
        error: "",
        success: false
    });

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const payload = {
            name: data.get("name")?.trim(),
            email: data.get("email")?.trim(),
            phone: data.get("phone")?.trim(),
            website: data.get("website")?.trim(),
            source: "demo-form"
        };

        setStatus({ loading: true, error: "", success: false });
        try {
            await submitLead(payload);
            setStatus({ loading: false, error: "", success: true });
            form.reset();
        } catch (error) {
            setStatus({
                loading: false,
                error: error?.message || "Unable to submit the form.",
                success: false
            });
        }
    };

    return(
        <div className="model">
            <div className="model-content">
                {/* close button */}
                <span className="close-btn" onClick={closeForm}>
                   X
                </span>
                <div className="form-container">
                    {/* left side */}
                    <div className="form-left">
                         <img
                    src={logo} 
                        alt="Feature showcase" 
                        className="main-showcase-image"
                    />
                        <h2>You're off to a great start.</h2>
                        <p>Fill in these details and our team will contact you soon.</p>
                    </div>

                    {/* right side */}
                    <div className="form-right">
                        <form onSubmit={handleSubmit}>
                            <input type="text" name="name" placeholder="Full Name" required />
                            <input type="email" name="email" placeholder="Email" required />
                            <input type="text" name="phone" placeholder="Phone" required />
                            <input type="text" name="website" placeholder="Website" required />
                            <button className="demo-btn" type="submit" disabled={status.loading}>
                                {status.loading ? "Submitting..." : "Request a Demo"}
                            </button>
                            {status.success && (
                                <p className="form-status success">Thanks! We&apos;ll reach out soon.</p>
                            )}
                            {status.error && (
                                <p className="form-status error">{status.error}</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default DemoForm;
