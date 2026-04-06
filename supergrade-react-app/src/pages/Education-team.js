import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, FileText, Home, ListFilter, Lock, MessageCircle, Search, Settings, Smartphone, User, Users, X, Send } from 'lucide-react';
import './Education-team.css';
import Header from '../components/Header';
import main from "../assets/admission-page-min.png"
import applicant from "../assets/Feature-image-admission-min.webp"
import central from "../assets/central-command-2-min-1.jpg"
import institution1 from "../assets/SRM-.png"
import institution6 from "../assets/Amrita-.png"
import institution2 from "../assets/NMAT-by-GMAC.png"
import institution3 from "../assets/XAT-logo-1-1.png"
import institution4 from "../assets/Manipal.png"
import institution5 from "../assets/Lovely-Professional-University-Logo.png"
import feature from  "../assets/applicant-engagement-modal-min-1.jpg"
import screen from "../assets/screens-4-min-1.webp"
import post from "../assets/post-application-2-min-1.jpg"
import nopaperforms from "../assets/NoPaperForms-Logo-01.png"
import meritto from "../assets/meritto.png"
import collexo from "../assets/collexo-logo.png"
import uniapply from "../assets/uniapply-black.png"
import googleplay from "../assets/google-play-1.png"
import ios from "../assets/ios.png"
import twitter from "../assets/Twitter-Log-Black.png"
import supergrad from "../assets/Supergrad-Logo.jpg"
import facebook from "../assets/facebook.png"
import linkedin from "../assets/linkedin.png"
import insta from "../assets/insta.jfif"
import youtube from "../assets/youtube.png"
import { ArrowIcon } from '../components/Icons';  
const EducationTeam = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);
  return (
    <div className="education-team-page">
      <Header />

      <section className="education-hero-section">
        <div className="education-hero-inner">
          <div className="education-hero-content">
            <div className="education-breadcrumbs">
              <Home size={14} color="#111827" />
              <span>&raquo;</span>
              <span>Education Crm For Admission Management Teams</span>
            </div>

            <h1>
              Education CRM for
              <br />
              Admissions Management
              <br />
              Team
            </h1>

            <p>
              Incredibly advance your Admission Management with an all-in-one
              <br />
              platform designed to help you scale.
            </p>

            <Link to="/DemoForm" className="btn-primary">
            Schedule a Demo
          </Link>
          </div>

          <div className="education-hero-visual">
            <img
              src={main}
              alt="Dummy admissions management illustration"
              loading="lazy"
            />
          </div>
        </div>
          <Link to="/GetaCallBack" className="education-callback-badge">
                       Get a Callback
                     </Link>
      
      </section>

      <section className="education-efficiency-section">
        <div className="education-efficiency-container">
          <h2>
            Increase Operational Efficiency of your Teams and
            <br />
            Scale your Admissions
          </h2>

          <div className="education-efficiency-grid">
            <article className="education-efficiency-card">
              <div className="education-efficiency-icon-wrap">
                <span className="education-efficiency-icon-bg"></span>
                <FileText size={40} strokeWidth={1.7} />
              </div>
              <p>
                360&deg; Central Command to
                <br />
                manage Applications
              </p>
            </article>

            <article className="education-efficiency-card">
              <div className="education-efficiency-icon-wrap">
                <span className="education-efficiency-icon-bg"></span>
                <Settings size={40} strokeWidth={1.7} />
              </div>
              <p>
                Cut Down Manual Efforts
                <br />
                and Streamline Processes
              </p>
            </article>

            <article className="education-efficiency-card">
              <div className="education-efficiency-icon-wrap">
                <span className="education-efficiency-icon-bg"></span>
                <MessageCircle size={40} strokeWidth={1.7} />
              </div>
              <p>
                Prioritize, Engage, and
                <br />
                Nurture: from anywhere
              </p>
            </article>

            <article className="education-efficiency-card">
              <div className="education-efficiency-icon-wrap">
                <span className="education-efficiency-icon-bg"></span>
                <Users size={40} strokeWidth={1.7} />
              </div>
              <p>
                Seamlessly Manage Post
                <br />
                Application Processes
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="education-tools-section">
        <div className="education-tools-container">
          <div className="education-tools-visual">
            <img
              src={applicant}
              alt="Dummy application management tools illustration"
              loading="lazy"
            />
          </div>

          <div className="education-tools-content">
            <h2>
              Equip yourself with the most comprehensive
              <br />
              set of Application Management tools
            </h2>

            <p>
              We understand that Admissions are the core of your Institution.
              <br />
              Streamline the entire candidate journey, from inquiry to enrollment.
              <br />
              Delight your prospective students and teams alike with the
              <br />
              seamlessness!
            </p>
          </div>
        </div>
      </section>

      <section className="education-command-section">
        <div className="education-command-container">
          <h2>Your 360&deg; Central Command Center for Applications</h2>
          <p>
            Manage all applications at a glance. Advance your search within the Application Pool to pinpoint applications to their status. Do what
            <br />
            you want to do, without leaving silos behind!
          </p>

          <div className="education-command-visual">
            <img
              src={central}
              alt="Dummy application manager dashboard"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="education-processing-section">
        <div className="education-processing-container">
          <article className="education-processing-card">
            <div className="education-processing-icon-wrap">
              <span className="education-processing-icon-bg"></span>
              <Search size={42} strokeWidth={1.8} />
            </div>

            <h3>Seamless Application Processing</h3>
            <p>
              Never miss a pulse of the
              <br />
              registrations, admissions, and fee
              <br />
              payments. Customize your
              <br />
              dashboard to see what&apos;s important
              <br />
              to you real-time and pivot data
              <br />
              points to analyze application and
              <br />
              revenue trends.
            </p>

            <a href="/" className="education-processing-link">Know More</a>
          </article>

          <article className="education-processing-card">
            <div className="education-processing-icon-wrap">
              <span className="education-processing-icon-bg"></span>
              <ListFilter size={42} strokeWidth={1.8} />
            </div>

            <h3>Advanced Search and Filtering</h3>
            <p>
              With Meritto Advanced Filters, you
              <br />
              could fuse as many filters as you
              <br />
              like to sort and filter your leads and
              <br />
              applications.
            </p>

            <a href="/" className="education-processing-link">Know More</a>
          </article>

          <article className="education-processing-card">
            <div className="education-processing-icon-wrap">
              <span className="education-processing-icon-bg"></span>
              <BarChart3 size={42} strokeWidth={1.8} />
            </div>

            <h3>Application Reports and Analytics</h3>
            <p>
              Readily evaluate your Admissions
              <br />
              for trends and performances or to
              <br />
              identify bottlenecks. Benchmark
              <br />
              Application Numbers or choose to
              <br />
              view the Student Quality Index.
              <br />
              Strategically drive your admission
              <br />
              efforts!
            </p>

            <a href="/" className="education-processing-link">Know More</a>
          </article>
        </div>
      </section>

      <section className="education-institutions-section">
        <div className="education-institutions-container">
          <p className="education-institutions-title">
            Over 1000+ institutions have aligned our solutions with their enrollments to succeed.
          </p>
          <a href="/" className="education-institutions-link">Join them now!</a>

          <div className="education-institutions-logos">
            <div className="education-institutions-logo">
              <img src={institution6} alt="Amrita logo" loading="lazy" />
            </div>
            <div className="education-institutions-logo">
              <img src={institution1} alt="SRM logo" loading="lazy" />
            </div>
            <div className="education-institutions-logo">
              <img src={institution2} alt="NMAT logo" loading="lazy" />
            </div>
            <div className="education-institutions-logo">
              <img src={institution3} alt="XAT logo" loading="lazy" />
            </div>
            <div className="education-institutions-logo">
              <img src={institution4} alt="Manipal logo" loading="lazy" />
            </div>
            <div className="education-institutions-logo">
              <img src={institution5} alt="LPU logo" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="education-engagement-section">
        <div className="education-engagement-container">
          <h2>Advance your Applicant Engagement and Nurturing</h2>
          <p>
            A seamless and personalized experience makes student turn-around effortless and quick. Map engagement workflows to deliver an
            <br />
            omni-channel experience to your prospective students!
          </p>

          <div className="education-engagement-visual">
            <img
              src={feature}
              alt="Dummy applicant engagement dashboard"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="education-nurturing-section">
        <div className="education-nurturing-container">
          <div className="education-nurturing-panel">
            <div className="education-nurturing-item">
              <p className="education-nurturing-lead">
                Our record with equipping Admission
                <br />
                Teams across Institutions
              </p>
            </div>

            <div className="education-nurturing-item">
              <p className="education-nurturing-value">2M+</p>
              <p className="education-nurturing-label">Applications Processed</p>
            </div>

            <div className="education-nurturing-item">
              <p className="education-nurturing-value">Upto 60%</p>
              <p className="education-nurturing-label">Optimization of Operational Efficiency</p>
            </div>
          </div>
        </div>
      </section>

      <section className="education-mobilize-section">
        <div className="education-mobilize-container">
          <h2>Personalize Access, Mobilize your Admission Teams</h2>
          <p>
            Admissions aren&apos;t a one-person job. This is exactly why we let you configure user access to share what&apos;s needed only. What&apos;s next?
            <br />
            Equip them with ease, agility to manage admissions remotely or while on the move!
          </p>

          <div className="education-mobilize-visual">
            <img
              src={screen}
              alt="Dummy admission access and templates dashboard"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="education-mobile-assistant-section">
        <div className="education-mobile-assistant-container">
          <article className="education-mobile-assistant-card">
            <div className="education-mobile-assistant-icon-wrap">
              <span className="education-mobile-assistant-icon-bg"></span>
              <Smartphone size={42} strokeWidth={1.8} />
            </div>

            <h3>Admissions Made Mobile</h3>
            <p>
              Whether it&apos;s checking on your Admissions data or reaching
              <br />
              out to your Applicants, you could do it all on the move. No
              <br />
              matter where you are!
            </p>

            <a href="/" className="education-mobile-assistant-link">Know More</a>
          </article>

          <article className="education-mobile-assistant-card">
            <div className="education-mobile-assistant-icon-wrap">
              <span className="education-mobile-assistant-icon-bg"></span>
              <User size={42} strokeWidth={1.8} />
            </div>

            <h3>Put the smartest admission assistant to work</h3>
            <p>
              Built to intelligently engage your prospective students, Niaa
              <br />
              can provide them with the best counseling
              <br />
              experience.Forms, Dates, Campus, or Life at your college?
              <br />
              Let Niaa automatically answer questions on your web
              <br />
              pages or even WhatsApp!
            </p>

            <a href="/" className="education-mobile-assistant-link">Know More</a>
          </article>
        </div>
      </section>

      <section className="education-post-process-section">
        <div className="education-post-process-container">
          <h2>Manage Post-Application Processes Seamlessly</h2>
          <p>
            Have Exams, Group Discussions, or Personal Interviews to manage after Applications? We have you covered! Fun fact, we don&apos;t stop
            <br />
            just there.
          </p>

          <div className="education-post-process-visual">
            <img
              src={post}
              alt="Dummy post-application management dashboard"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="education-post-process-features-section">
        <div className="education-post-process-features-container">
          <article className="education-post-process-feature-card">
            <div className="education-post-process-feature-icon-wrap">
              <span className="education-post-process-feature-icon-bg"></span>
              <Users size={42} strokeWidth={1.8} />
            </div>

            <h3>Manage GD-WAT and PI</h3>
            <p>
              Plan your Venue-GD Capacity,
              <br />
              Automate allocation of scores of
              <br />
              interview rounds, and panels based
              <br />
              on logics for as many candidates as
              <br />
              you have. Enable online scoring to
              <br />
              instantly generate merit and
              <br />
              shortlists!
            </p>

            <a href="/" className="education-post-process-feature-link">Know More</a>
          </article>

          <article className="education-post-process-feature-card">
            <div className="education-post-process-feature-icon-wrap">
              <span className="education-post-process-feature-icon-bg"></span>
              <FileText size={42} strokeWidth={1.8} />
            </div>

            <h3>Make Fee Payments Easy</h3>
            <p>
              Whether it&apos;s the Application Fee,
              <br />
              Exam Fee Hostel Fee, or the Token
              <br />
              Fee, you could allow your
              <br />
              applicants to make them in a click
              <br />
              while you seamlessly manage
              <br />
              payments from a centralized
              <br />
              dashboard to confirm enrollments.
            </p>

            <a href="/" className="education-post-process-feature-link">Know More</a>
          </article>

          <article className="education-post-process-feature-card">
            <div className="education-post-process-feature-icon-wrap">
              <span className="education-post-process-feature-icon-bg"></span>
              <Search size={42} strokeWidth={1.8} />
            </div>

            <h3>Manage Applicant Documents</h3>
            <p>
              With a single repository for all your
              <br />
              candidate documents, download,
              <br />
              verify, approve or reject them all
              <br />
              hassle-free in a click!
            </p>

            <a href="/" className="education-post-process-feature-link">Know More</a>
          </article>
        </div>
      </section>

      {/* More Teams Section */}
      <section className="crm-more-teams-section">
        <div className="crm-more-teams-container">
          <h2>There&apos;s more for all your teams</h2>
          <p>Know more about our solutions that empower your teams to do more of everything that&apos;s important</p>

          <div className="crm-more-teams-grid">
            {[
              {
                label: 'Admission',
                bgClass: 'team-card-admission',
                avatar:
                  'https://api.dicebear.com/9.x/adventurer/svg?seed=Admission&backgroundColor=fde68a'
              },
              {
                label: 'Finance',
                bgClass: 'team-card-finance',
                avatar:
                  'https://api.dicebear.com/9.x/adventurer/svg?seed=Finance&backgroundColor=86efac'
              },
              {
                label: 'IT',
                bgClass: 'team-card-it',
                avatar:
                  'https://api.dicebear.com/9.x/adventurer/svg?seed=IT&backgroundColor=fca5a5'
              },
              {
                label: 'Management',
                bgClass: 'team-card-management',
                avatar:
                  'https://api.dicebear.com/9.x/adventurer/svg?seed=Management&backgroundColor=67e8f9'
              },
              {
                label: 'Marketing',
                bgClass: 'team-card-marketing',
                avatar:
                  'https://api.dicebear.com/9.x/adventurer/svg?seed=Marketing&backgroundColor=93c5fd'
              }
            ].map((team) => (
              <div className="crm-team-solution-card" key={team.label}>
                <div className={`crm-team-avatar-box ${team.bgClass}`}>
                  <img src={team.avatar} alt={team.label} loading="lazy" />
                </div>
                <span>{team.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section className="crm-faq-section">
        <div className="crm-faq-container">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to frequently asked questions about Meritto&apos;s admission management software.</p>

          <div className="crm-faq-list">
            {[
              'What is a Sales Platform?',
              'How does Meritto use AI to improve lead prioritization and sales productivity?',
              "How does Meritto's sales platform use AI to automate day-to-day sales operations?"
            ].map((question) => (
              <button key={question} type="button" className="crm-faq-item">
                <span className="crm-faq-item-left">
                  <span className="crm-faq-check">&#10003;</span>
                  <span>{question}</span>
                </span>
                <span className="crm-faq-plus">+</span>
              </button>
            ))}
          </div>

          <div className="crm-faq-footer">
            <span>Still Have questions?</span>
            <a href="/" className="crm-faq-email-btn">
              Email Us <span>&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="crm-bottom-cta-section">
        <div className="crm-bottom-cta-container">
          <div className="crm-bottom-cta-content">
            <h2>See Meritto in action</h2>
            <p>
              Know how you could equip your teams to be more productive with our purpose-built solutions and
              grow your enrollments like never before.
            </p>
          </div>
          <div className="crm-bottom-cta-divider"></div>
          <div className="crm-bottom-cta-action">
            <Link to="/DemoForm" className="btn-primary">
            Schedule a Demo 
          </Link>
          </div>
        </div>
      </section>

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
            <a href="mailto:connect@meritto.com" className="crm-footer-contact-link">connect@meritto.com</a>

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
                  'Academy by Meritto',
                  'Illuminate by Meritto',
                  'Insights by Meritto',
                  'Founders Table',
                  'Videos',
                  'Quick Reads',
                  'Enrollymics by Meritto',
                  'Evolve by Meritto',
                  'Blog',
                  'Meritto AI Labs'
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
              <img src={meritto} alt="Business logo 1" loading="lazy" />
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

export default EducationTeam;
