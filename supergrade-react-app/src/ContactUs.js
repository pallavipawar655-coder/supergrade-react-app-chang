import React, { useState } from 'react';
import { submitLead } from './api/leadApi';
import { MessageCircle, Send, X } from 'lucide-react';
import Header from './components/Header';

import './ContactUs.css';
import gurugram from './assets/gurugram-city-min.webp'
import pune from './assets/Pune-shaniwar-wada-min.webp'
import banglore from './assets/banglore-min.webp'
import chennai from './assets/chennai-min.webp'
import charminar from './assets/Charminar.png'
import bhubaneshwar from './assets/bhubaneshwar.png'
import buddhist from './assets/Buddhist-Monuments-Bhopal.png'
import dehradun from './assets/Dehradun-icon.png'
import gateway from './assets/gate-of-India.png'
import gate from './assets/Gate.png'
import Indore from './assets/Indore-Monument.png'
import Jaipur from './assets/Jaipur-Hawa-Mahal-min.webp'
import kolkata from './assets/Kolkata-min.webp'
import mohali from './assets/mohali-new.webp'
import ahmadabad from './assets/ahmadabad-min.webp'
import nopaperforms from "./assets/NoPaperForms-Logo-01.png"
import Supergrad from "./assets/meritto.png"
import collexo from "./assets/collexo-logo.png"
import uniapply from "./assets/uniapply-black.png"
import googleplay from "./assets/google-play-1.png"
import ios from "./assets/ios.png"
import twitter from "./assets/Twitter-Log-Black.png"
import supergrad from "./assets/Supergrad-Logo.jpg"
import facebook from "./assets/facebook.png"
import linkedin from "./assets/linkedin.png"
import insta from "./assets/insta.jfif"
import youtube from "./assets/youtube.png"

function ContactUs() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    website: ''
  });
  const [formStatus, setFormStatus] = useState({
    loading: false,
    error: '',
    success: false
  });

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setFormStatus({ loading: true, error: '', success: false });
    try {
      await submitLead({
        ...formData,
        source: 'contact-us'
      });
      setFormStatus({ loading: false, error: '', success: true });
      setFormData({
        name: '',
        email: '',
        countryCode: '+91',
        phone: '',
        website: ''
      });
    } catch (error) {
      setFormStatus({
        loading: false,
        error: error?.message || 'Unable to submit the form.',
        success: false
      });
    }
  };

  return (
    <div className="contact-page">
      <Header />
      <div className="contact-shell">
        <nav className="breadcrumb" aria-label="breadcrumb">
          <span className="breadcrumb-icon" aria-hidden="true">
            🏺
          </span>
          <span className="breadcrumb-divider">›</span>
          <span className="breadcrumb-current">Contact Us</span>
        </nav>

        <section className="contact-hero">
          <div className="contact-copy">
            <h1>Contact Us</h1>
            <p>
              Our team would love to answer all your questions be it about the
              features, pricing, or the current trends in the education industry.
            </p>
            <button className="primary-outline" type="button">
              Existing User Login <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="contact-card" aria-label="See Meritto in action">
            <h2>See Meritto in Action</h2>
            <form className="contact-form" onSubmit={handleFormSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name *"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleFormChange}
                required
              />
              <div className="phone-group">
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleFormChange}
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number *"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <input
                type="url"
                name="website"
                placeholder="Organization Website *"
                value={formData.website}
                onChange={handleFormChange}
                required
              />
              <button type="submit" className="form-button" disabled={formStatus.loading}>
                {formStatus.loading ? 'Submitting...' : 'Request a Demo'}
              </button>
              {formStatus.success && (
                <p className="form-status success">Thanks! We&apos;ll be in touch shortly.</p>
              )}
              {formStatus.error && (
                <p className="form-status error">{formStatus.error}</p>
              )}
            </form>
          </div>


        </section>

        <section className="contact-queries">
          <article className="query-card">
            <h3>Sales Enquiries</h3>
            <p>
              Interested in getting your teams to work as one? Talk to our experts
              today.
            </p>
            <p className="contact-label">
              Phone No: <span>+91 – 7303 39 3210</span>
            </p>
            <p className="contact-label">
              Email ID: <span>connect@meritto.com</span>
            </p>
          </article>

          <article className="query-card">
            <h3>Support Enquiries</h3>
            <p>
              Using our platform and seem to need some help? Get in touch with our
              customer support.
            </p>
            <p className="contact-label">
              Email ID: <span>ticket@meritto.com</span>
            </p>
          </article>
        </section>

        <section className="office-locations">
          <div className="section-heading">
            <h2>Office Locations</h2>
            <p>When not on the cloud, or in people’s hearts, we work from here</p>
          </div>

          <div className="office-grid">
            <article className="office-card head-office">
              <div className="office-title">
                <p className="office-label">Head Office</p>
                <h3>Gurugram, Haryana</h3>
              </div>
              <p className="office-address">
                1st Floor, Plot No – 242 and 243, AIHP Palms, Udyog Vihar, Phase 4,
                Gurugram, Haryana-122015
              </p>
               <img src={gurugram} alt="SAP" />

              
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                 <img src={banglore} alt="SAP" />
              </div>
              <p className="office-label">Regional Office</p>
              <h3>Bangalore, Karnataka</h3>
              <p className="office-address">
                KustomWork, #1611, 7th Cross, 19th Main, Sector – 1, HSR Layout,
                Bengaluru, Karnataka – 560102
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={chennai} alt="SAP" />
              </div>
              <p className="office-label">Regional Office</p>
              <h3>Chennai, Tamil Nadu</h3>
              <p className="office-address">
                Office No 01, IndiQube Viceroy, Rajbhavan Telephone Exchange, Sardar
                Patel Rd, Little Mount, Guindy, Chennai, Tamil Nadu 600032
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
              <img src={pune} alt="SAP" />
              </div>
              <p className="office-label">Regional Office</p>
              <h3>Pune, Maharashtra</h3>
              <p className="office-address">
                12th floor, Awfis Gold, Eleven West, Pancard Club Rd, Baner, Pune,
                Maharashtra 411069
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={ahmadabad} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Ahmedabad, Gujarat</h3>
              <p className="office-address">
                Mondeal Heights, B Wing, 1701 Near Novotel Hotel, Sarkhej –
                Gandhinagar Hwy, Ahmedabad, Gujarat – 380015
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={bhubaneshwar} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Ahmedabad, Gujarat</h3>
              <p className="office-address">
                Mondeal Heights, B Wing, 1701 Near Novotel Hotel, Sarkhej –
                Gandhinagar Hwy, Ahmedabad, Gujarat – 380015
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={charminar} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Hyderabad, Telangana</h3>
              <p className="office-address">
                Vcollab work spaces, 5th floor, Capital Pk Rd,Ayyappa Society, VIP Hills, Silicon Valley, Madhapur, Hyderabad, Telangana 500081
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={buddhist} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Bhopal, Madhya Pradesh</h3>
              <p className="office-address">
                Plot no. 238, first Flor, Patel Complex, MP Nagar Zone 1, Bhopal,Madhya Pradesh 462016
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={dehradun} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Dehradun, Uttarakhand</h3>
              <p className="office-address">
                2nd & 3rd Floor, 412/28/114, Canal Rd, Jakhan, Dehradun, Uttarakhand 248001
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={gateway} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Guwahati, Assam</h3>
              <p className="office-address">
                Exotica Workspace, 4th Floor, Exotica Greens Commercial, Above Reliance Centro, 191, R.G. Baruah Road, Guwahati- 781005
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={Indore} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Indore, Madhya Pradesh</h3>
              <p className="office-address">
              4th Floor, Elite House, Ravindra Nagar, Old Palasia, Indore, Madhya Pradesh 452001</p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={Jaipur} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Jaipur, Rajasthan</h3>
              <p className="office-address">
                Aarna Coworking,
C-31, Lalkothi, Pankaj Singhvi Marg Lalkothi, Jaipur
Rajasthan 302015
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={kolkata} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Kolkata, West Bengal</h3>
              <p className="office-address">
               AKASA Coworking, PS Srijan Corporate Park GP Block, Sector-V, Unit No 1102. Tower No-1, 11th Floor, Kolkata, West Bengal 700091
              </p>
            </article>

            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={mohali} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Mohali, Punjab</h3>
              <p className="office-address">
                3rd floor, Verma Towers, Nxt 57 Co-Working space, F-88, Near Uchit Diagnostic Centre, Phase 7, Mohali, Punjab – 160055
              </p>
            </article>
              
            <article className="office-card">
              <div className="office-icon" aria-hidden="true">
                <img src={gate} alt="SAP" />
              </div>
              <p className="office-label">Satellite Office</p>
              <h3>Ahmedabad, Gujarat</h3>
              <p className="office-address">
                Mondeal Heights, B Wing, 1701 Near Novotel Hotel, Sarkhej –
                Gandhinagar Hwy, Ahmedabad, Gujarat – 380015
              </p>
            </article>

          </div>
        </section>
      </div>
      
  

      {/* Footer Section */}
      <footer className="crm-footer-section">
        <div className="crm-footer-main">
          <div className="crm-footer-brand-col">
            <img
              src={supergrad}
              alt="super-grad logo"
              className="crm-footer-brand-logo"
              loading="lazy"
            />
            <a href="tel:+917303393210" className="crm-footer-contact-link">+91-7303393210</a>
            <a href="mailto:connect@Supergrad.com" className="crm-footer-contact-link">connect@Supergrad.com</a>

            <div className="crm-footer-socials">
              <a href="https://www.linkedin.com" aria-label="LinkedIn"><img
              src={linkedin}
              alt="Linked In"
              className="crm-footer-social-icon"
              loading="lazy"
            />
            </a>
              <a href="https://www.twitter.com" aria-label="X"><img
              src={twitter}
              alt="Twitter"
              className="crm-footer-social-icon"
              loading="lazy"
            /></a>
              <a href="https://www.facebook.com/home.php" aria-label="Facebook"><img
              src={facebook}
              alt="Facebook"
              className="crm-footer-social-icon"
              loading="lazy"/>
                </a>
              <a href="https://www.instagram.com/?hl=en" aria-label="Instagram"><img
              src={insta}
              alt="Instagram"
              className="crm-footer-social-icon"
              loading="lazy"/>
              </a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><img
              src={youtube}
              alt="Youtube"
              className="crm-footer-social-icon"
              loading="lazy"/>
              </a>
            </div>

            <div className="crm-footer-app-badges">
              <a href='https://play.google.com/' arial-label="playstore">
              <img
                src={googleplay}
                alt="Google Play"
                loading="lazy"
              />
              </a>
              <a href='https://www.apple.com/in/app-store/' arial-label="appstore">
              <img
                src={ios}
                alt="App Store"
                loading="lazy"
              />
              </a>
            </div>
          </div>

          <div className="crm-footer-links-grid">
            {[
              {
                title: 'Product',
                links: [
                  'Enrollment Cloud',
                  'Education CRM',
                  'Application Platform',
                  'Payment Cloud',
                  'Echo',
                  'Niaa - The Education Chatbot',
                  'Mobile App',
                  'Admission Management Software'
                ]
              },
              {
                title: 'Industries',
                links: [
                  'EdTech',
                  'Coaching & Training Institutes',
                  'K12 Schools',
                  'Preschool & Play Schools',
                  'Online Degree Programmes',
                  'Higher Education',
                  'Study Abroad Consultants'
                ]
              },
              {
                title: 'Community',
                links: [
                  'Academy by Supergrad',
                  'Illuminate by Supergrad',
                  'Insights by Supergrad',
                  'Founders Table',
                  'Videos',
                  'Quick Reads',
                  'Enrollymics by Supergrad',
                  'Evolve by Supergrad',
                  'Blog',
                  'Supergrad AI Labs'
                ]
              },
              {
                title: 'Company',
                links: [
                  'About Us',
                  'Our Partners',
                  'Success Stories',
                  'Contact Us',
                  'Career',
                  'Media Kit',
                  'Security & Compliance'
                ]
              }
            ].map((group) => (
              <div className="crm-footer-link-col" key={group.title}>
                <h4>{group.title} &rarr;</h4>
                <ul>
                  {group.links.map((link) => (
                    <li key={link}><a href="/">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="crm-footer-middle">
          <div className="crm-footer-middle-left">
            <img
              src={nopaperforms}
              alt="Nopaperforms logo"
              className="crm-footer-middle-logo"
              loading="lazy"
            />
            <p>All Rights Reserved © 2026 NoPaperForms Solutions Limited</p>
          </div>
          <div className="crm-footer-middle-right">
            <span>Our Businesses</span>
            <div className="crm-footer-business-logos">
              <img src={Supergrad} alt="Business logo 1" loading="lazy" />
              <img src={collexo} alt="Business logo 2" loading="lazy" />
              <img src={uniapply} alt="Business logo 3" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="crm-footer-bottom">
          <a href="/">Privacy Policy</a>
          <span>|</span>
          <a href="/">Terms and Conditions</a>
          <span>|</span>
          <a href="/">Security &amp; Compliance</a>
        </div>
      </footer>


      {/* Floating Chat Widget */}
      <div className={`crm-chat-widget ${isChatOpen ? 'is-open' : ''}`}>
        {isChatOpen && (
          <div className="crm-chat-window">
            <div className="crm-chat-header">
              <div className="crm-chat-header-info">
                <div className="crm-chat-avatar-status">
                  <div className="crm-chat-avatar">AI</div>
                  <span className="crm-chat-status-dot"></span>
                </div>
                <div>
                  <h4>Mio AI</h4>
                  <p>Always online</p>
                </div>
              </div>
              <button className="crm-chat-close" onClick={toggleChat} aria-label="Close chat">
                <X size={20} />
              </button>
            </div>
            <div className="crm-chat-messages">
              <div className="crm-chat-message bot">
                <p>Hi there! 👋 How can I help you today?</p>
                <span>10:24 AM</span>
              </div>
            </div>
            <form className="crm-chat-input-area" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit" className="crm-chat-send-btn">
                <Send size={18} />
              </button>
            </form>
          </div>
        )}
        <button 
          className="crm-chat-toggle-btn" 
          onClick={toggleChat}
          aria-label={isChatOpen ? "Close chat" : "Open chat"}
        >
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
          {!isChatOpen && <span className="crm-chat-notification">1</span>}
        </button>
      </div>

    </div>
  );
};

export default ContactUs;
