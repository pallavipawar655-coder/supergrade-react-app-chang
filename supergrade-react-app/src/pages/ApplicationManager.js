import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
    ArrowRight,
    CheckCircle,
    Mail,
    Phone,
    Home,
    ChevronDown,
    ChevronUp,
    Search,
    Filter,
    Layers,
    Upload,
    BarChart2,
    Share2,
    MessageCircle,
    Facebook,
    Instagram,
    Linkedin,
    Youtube,
    Twitter,
    Lock
} from 'lucide-react';
import './ApplicationManager.css';

// Reusing assets from existing paths if needed, otherwise using remote URLs for consistency with provided HTML
import Supergrad from "../img/Supergrad-Logo.jpg";
import twitterIcon from '../assets/Twitter-Log-Black.png';
import googlePlayIcon from '../assets/google-play-1.png';
import iosIcon from '../assets/ios.png';
import merittoLogo from "../assets/meritto-formerly-nopaperforms.png";
import linkedinIcon from '../assets/linkedin.png';
import facebookIcon from '../assets/facebook.png';
import instagramIcon from '../assets/insta.jfif';
import youtubeIcon from '../assets/youtube.png';


const ApplicationManager = () => {
    const [activeFaq, setActiveFaq] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    const faqs = [
        {
            question: "How does AI enhance application management in Meritto’s platform?",
            answer: "Meritto’s AI-powered Application Manager simplifies admissions by intelligently organizing, sorting, and prioritizing applications. It learns from past applicant behavior and application patterns to surface high-intent leads, optimize engagement timing, and streamline counselor workflows—so your team focuses on what matters most."
        },   
        {
            question: "How does AI help reduce manual work in application processing?",
            answer: "Meritto’s AI Engine automates repetitive tasks like filtering applications, sending reminders, tagging statuses, and updating records. It also enables smart data validation and auto-suggestions during bulk uploads, ensuring faster processing and fewer human errors—especially during peak admissions."
        }
    ];

    return (
        <div className="app-manager-container">
            <Header />

            {/* Breadcrumb */}
            <div className="breadcrumb-nav">
                <div className="container">
                    <ol className="breadcrumb">
                        <li><Link to="/"><Home size={14} /></Link></li>
                        <li className="separator">»</li>
                        <li><Link to="/Application-Platform">Application Automation</Link></li>
                        <li className="separator">»</li>
                        <li className="active">Admission Application Manager</li>
                    </ol>
                </div> 
            </div>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <h1 className="hero-title">
                                Simplify admissions with <br />
                                <span className="highlight">Meritto’s Application Manager</span>
                            </h1>
                            <p className="hero-description">
                                Track applications, create custom reports, optimize workflows, and manage every aspect of admissions—all in one place.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div className="hero-form-card">
                                <iframe
                                    src="https://widgets.nopaperforms.com/register?&r=https://www.google.com/&q=&w=2bab95989604552c81bf8f1a8ecfb701&m=&cu=https://www.meritto.com/application-automation/admission-application-manager/"
                                    frameBorder="0"
                                    width="100%"
                                    height="400px"
                                    title="Registration Form"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Admissions Health Tracker */}
            <section className="section-health-tracker text-center">
                <div className="container">
                    <h2 className="section-title">Keep a complete track of your admissions health in one view</h2>
                    <p className="section-subtitle">
                        Access a flexible, customizable console for all your applicant data. With a complete overview of every submitted application, you can easily search, sort, and edit details in one streamlined platform. Simplify your admissions process by managing prospective student information efficiently—all from a single, unified console.
                    </p>
                    <div className="image-wrapper">
                        <img
                            src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/keep-a-complete-track-of-your-admisssion-health-in-one-view.png"
                            alt="Admissions Health Tracker"
                            className="img-fluid rounded shadow-lg"
                        />
                    </div>
                </div>
            </section>

            {/* Features (Alternating) */}
            <section className="feature-alternating">
                <div className="container">
                    {/* Bulk Upload */}
                    <div className="row align-items-center feature-item">
                        <div className="col-md-6 order-md-2">
                            <h2 className="feature-title">Effortlessly upload and manage your application data</h2>
                            <p className="feature-text">
                                Meritto’s Application Manager features an import function that lets you upload both single and bulk applications—ideal for walk-ins or large datasets. Instantly capture all information into a centralized system, where each entry is automatically tagged and tracked for seamless data management. You can also bulk-upload applications from previous sessions to unlock the power of predictive analytics, giving you valuable insights for future admissions.
                            </p>
                        </div>
                        <div className="col-md-6 order-md-1">
                            <div className="image-holder">
                                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/effortlessly-upload-and-manage-application-data.png" alt="Effortless Upload" className="img-fluid" />
                            </div>
                        </div>
                    </div>

                    {/* Quick Filters */}
                    <div className="row align-items-center feature-item mt-5 pt-5">
                        <div className="col-md-6">
                            <h2 className="feature-title">Quickly apply your go-to filters for efficient application management</h2>
                            <p className="feature-text">
                                With Quick Filters, streamline your daily tasks by accessing key applicant data effortlessly. It brings filter options to the forefront, allowing you to apply your most frequently used filters in just a few clicks. Whether sorting applicants by stage, checking form completion, or updating token fee status, it enables your team to work faster and more efficiently.
                            </p>
                        </div>
                        <div className="col-md-6">
                            <div className="image-holder">
                                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/quick-filter.png" alt="Quick Filters" className="img-fluid" />
                            </div>
                        </div>
                    </div>

                    {/* Advanced Filters */}
                    <div className="row align-items-center feature-item mt-5 pt-5">
                        <div className="col-md-6 order-md-2">
                            <h2 className="feature-title">Prioritize engagement with Advanced Filters</h2>
                            <p className="feature-text">
                                Advanced filters empower you to slice and dice data according to your specific requirements. Apply multiple filters based on any criteria to fetch the exact applications you need—within seconds. With the ability to create complex conditional logic using AND and OR operators, you can apply criteria to the ‘n’ number of application fields effortlessly. Save the filters that you have set so you can revisit your applicants anytime with a single click.
                            </p>
                        </div>
                        <div className="col-md-6 order-md-1">
                            <div className="image-holder">
                                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/filter-and-find-the-right-applicants-instantly.png" alt="Advanced Filters" className="img-fluid" />
                            </div>
                        </div>
                    </div>

                    {/* Remarketing */}
                    <div className="row align-items-center feature-item mt-5 pt-5">
                        <div className="col-md-6">
                            <h2 className="feature-title">Simplify remarketing with one-click integration</h2>
                            <p className="feature-text">
                                Export your applicant data directly to Facebook or Google Ads with just a click. Meritto enables you to manage all your remarketing efforts seamlessly from within your dashboard—no more manual data exchanges or lengthy upload processes. Simply configure your lists once, and the system automatically keeps them updated, so you can focus on engaging the right audience effortlessly.
                            </p>
                            <Link to="/education-crm/admission-remarketing-tools-integration/" className="btn-link-action">
                                Know More <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div className="col-md-6">
                            <div className="image-holder">
                                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/simplify-remarketing-with-one-click-integration.png" alt="Remarketing" className="img-fluid" />
                            </div>
                        </div>
                    </div>

                    {/* Engagement */}
                    <div className="row align-items-center feature-item mt-5 pt-5">
                        <div className="col-md-6 order-md-2">
                            <h2 className="feature-title">Engage with your applicants seamlessly</h2>
                            <p className="feature-text">
                                Meritto’s Application Manager lets you communicate directly with applicants through email, SMS, or bulk WhatsApp messages—even reaching out to their parents if needed. Choose from a range of templates for quick access, whether it’s a reminder to complete the form or a shortlisting letter. You can also craft custom messages and send them instantly—all without switching tabs or navigating complex spreadsheets.
                            </p>
                            <Link to="/education-crm/whatsapp-business-api-for-education/" className="btn-link-action">
                                Learn More about WhatsApp Business API <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div className="col-md-6 order-md-1">
                            <div className="image-holder">
                                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/engage-with-your-applicants-seamlessely.png" alt="Engagement" className="img-fluid" />
                            </div>
                        </div>
                    </div>

                    {/* Reporting */}
                    <div className="row align-items-center feature-item mt-5 pt-5">
                        <div className="col-md-6">
                            <h2 className="feature-title">Build powerful reports for smarter admissions management</h2>
                            <p className="feature-text">
                                Streamline your admissions process with a real-time, comprehensive reporting interface. Effortlessly track inquiries, registrations, admissions, and payments through intuitive, customizable reports. Filter data to focus on key metrics—whether it’s revenue by course, application trends by location, or payment statuses.
                            </p>
                            <Link to="/application-automation/application-reports-analytics-for-management/" className="btn-link-action">
                                Learn More about Application Reports and Analytics <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div className="col-md-6">
                            <div className="image-holder">
                                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2021/04/daily-tracker-min.webp" alt="Reporting" className="img-fluid" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        <section className="faq-section">
                <div className="container">
                    <h2 className="section-title text-center">Frequently Asked Questions</h2>
                    <p className="section-subtitle text-center mb-5">Get answers to frequently asked questions about Meritto’s admission management software.</p>

                    <div className="faq-list">
                        {faqs.map((faq, index) => (
                            <div key={index} className={`faq-item ${activeFaq === index ? 'active' : ''}`}>
                                <div className="faq-question" onClick={() => toggleFaq(index)}>
                                    <span className="faq-icon"><CheckCircle size={20} color="#00c999" /></span>
                                    <span className="question-text">{faq.question}</span>
                                    <span className="toggle-vicon">{activeFaq === index ? <ChevronUp /> : <ChevronDown />}</span>
                                </div>
                                {activeFaq === index && (
                                    <div className="faq-answer">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="faq-footer text-center mt-5">
                        <h3>Still Have questions?</h3>
                        <a href="mailto:connect@meritto.com" className="btn-email-us">Email Us</a>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="final-cta">
                <div className="container">
                    <div className="cta-card">
                        <div className="row align-items-center">
                            <div className="col-md-8">
                                <h2 className="cta-title">Ready to get started?</h2>
                                <p className="cta-text">Let us walk you through our product and what you can achieve with it.</p>
                            </div>
                            <div className="col-md-4 text-md-right">
                                <Link to="/DemoForm" className="btn-cta-demo">Schedule a Demo</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Section */}
            <Footer />

        </div>
    );
};

export default ApplicationManager;