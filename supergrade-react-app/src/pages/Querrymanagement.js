import React from 'react';
import './Querrymanagement.css';
import Header from '../components/Header';
import { Home, Lock, MessageCircle, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';

const Team = () => {
  return (
    <div className="crm-sales-page">
      <Header />

      {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={14} color="#111827" />
            <span>&raquo;</span>
            <span>Application Automation</span>
            <span>&raquo;</span>
            <span className="breadcrumb-text">Student Query Management System</span>
          </div>

          <h1 className="hero-heading">
            Unified Student Inquiry Management
          </h1>

          <p className="hero-subheading">
            Experience unparalleled efficiency in handling student inquiries, driving enrollment rates, and elevating student satisfaction.
          </p>

          <div className="hero-actions">
            <a href="/" className="hero-primary-btn">Schedule a Demo</a>
            <a href="/" className="hero-secondary-btn">
              <PlayCircle size={20} />
              Watch the Video
            </a>
          </div>
        </div>

        <div className="crm-hero-visual">
          <div className="query-stats-card">
            <h3>Manage Student Queries</h3>
            <div className="query-stat-row">
              <span>Total Queries</span>
              <strong>1654</strong>
            </div>
            <div className="query-stat-row">
              <span>Resolved Queries</span>
              <strong>869</strong>
            </div>
          </div>

          <div className="hero-chat-bubble hero-chat-bubble-left">
            <span></span>
          </div>
          <div className="hero-chat-bubble hero-chat-bubble-right">
            <span></span>
          </div>

          <div className="hero-people-scene">
            <div className="hero-person hero-person-main">
              <div className="hero-person-head"></div>
              <div className="hero-person-body"></div>
              <div className="hero-laptop"></div>
            </div>
            <div className="hero-person hero-person-small hero-person-top">
              <div className="hero-person-head"></div>
              <div className="hero-person-body"></div>
            </div>
            <div className="hero-person hero-person-small hero-person-right">
              <div className="hero-person-head"></div>
              <div className="hero-person-body"></div>
            </div>
          </div>

          <div className="side-badge">Get a Callback</div>
        </div>
      </main>

      <section className="crm-overview-section">
        <div className="crm-overview-container">
          <span className="crm-overview-badge">Consolidated System</span>
          <h2>Effortlessly Handle Student Queries with Meritto</h2>
          <p>
            Upgrade your student support system with Meritto&apos;s specialized Query Management System. It offers your candidates and their parents the ability to submit queries directly from their personal dashboard, while real-time notifications keep them updated on the progress of their inquiries. This interactive and intuitive platform has been tailored to fit the needs of diverse educational organizations - from Higher Education and Online Degree Programs to Coaching Institutes, EdTech companies, K-12 schools, and Preschools.
          </p>
          <p>
            In addition to its core features, Meritto&apos;s One View Dashboard provides instant access to Frequently Asked Questions (FAQs) and presents vital metrics at a glance, eliminating the need for repeated searches or queries. Immerse your institution in the Meritto experience and transform the way you manage student inquiries. This is where streamlined simplicity meets academic interaction.
          </p>
          <img
            src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/31-2-1.png"
            alt="Student query management system dashboard"
            className="crm-overview-image"
            loading="lazy"
          />
        </div>
      </section>

      <section className="crm-feature-highlight-section">
        <div className="crm-feature-highlight-container">
          <div className="crm-feature-highlight-image-wrap">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/32-2-1.png"
              alt="Enrollment support ticket conversation"
              className="crm-feature-highlight-image"
              loading="lazy"
            />
          </div>
          <div className="crm-feature-highlight-content">
            <h2>Robust Enrollment Support</h2>
            <p>
              Resolve queries as soon as the candidate raises a query! Allow your team to simply view the query, help the candidate with a reply, and close the conversation immediately so that the candidate could further proceed with the enrollment process and complete it until the end without a hassle.
            </p>
          </div>
        </div>
      </section>

      <section className="crm-feature-highlight-section crm-feature-highlight-section-alt">
        <div className="crm-feature-highlight-container">
          <div className="crm-feature-highlight-content">
            <h2>Assign leads to your Specific Team</h2>
            <p>
              Did we mention it&apos;s smart as well? You have queries flowing in, and it is just as important that your queries are marked for someone who&apos;s the most appropriate person to be able to resolve them. On the Meritto Support Desk, you could configure and auto-assign queries based on their nature or type. The respective teams are notified, so that they could work on the resolutions just as quickly!
            </p>
          </div>
          <div className="crm-feature-highlight-image-wrap">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/33-3.png"
              alt="Query allocation configuration dashboard"
              className="crm-feature-highlight-image"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="crm-feature-highlight-section crm-feature-highlight-section-alt">
        <div className="crm-feature-highlight-container">
          <div className="crm-feature-highlight-image-wrap">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/34-4-1.png"
              alt="Student query tracking dashboard"
              className="crm-feature-highlight-image"
              loading="lazy"
            />
          </div>
          <div className="crm-feature-highlight-content">
            <h2>Track the actions on Student Query</h2>
            <p>
              Track the number of queries generated, queries attended, queries resolved, queries escalated etc. with date and time for each action. Complete payment dispute resolutions and reconciliation queries to ensure error free and smooth application processing.
            </p>
          </div>
        </div>
      </section>

      <section className="crm-feature-highlight-section crm-feature-highlight-section-alt">
        <div className="crm-feature-highlight-container">
          <div className="crm-feature-highlight-image-wrap">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/35-2-1.png"
              alt="Push to FAQ screen"
              className="crm-feature-highlight-image"
              loading="lazy"
            />
          </div>
          <div className="crm-feature-highlight-content">
            <h2>Push to FAQ</h2>
            <p>
              Eliminate repetitive questions with the Push to FAQ functionality and directly send any query into the FAQ section. Reduce the burden on your teams and allow them to focus on conversions, while the candidate has a view of all basic questions readily available.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="crm-footer-section">
        <div className="crm-footer-main">
          <div className="crm-footer-brand-col">
            <img
              src="https://placehold.co/190x46/f1f3f5/111827?text=Dummy+Logo"
              alt="Brand logo"
              className="crm-footer-brand-logo"
              loading="lazy"
            />
            <a href="tel:+917303393210" className="crm-footer-contact-link">+91-7303393210</a>
            <a href="mailto:connect@meritto.com" className="crm-footer-contact-link">connect@meritto.com</a>

            <div className="crm-footer-socials">
              <a href="/" aria-label="LinkedIn">in</a>
              <a href="/" aria-label="X">x</a>
              <a href="/" aria-label="Facebook">f</a>
              <a href="/" aria-label="Instagram">ig</a>
              <a href="/" aria-label="YouTube">yt</a>
            </div>

            <div className="crm-footer-app-badges">
              <img
                src="https://placehold.co/132x40/111827/ffffff?text=Google+Play"
                alt="Google Play"
                loading="lazy"
              />
              <img
                src="https://placehold.co/132x40/4b5563/ffffff?text=App+Store"
                alt="App Store"
                loading="lazy"
              />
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
              src="https://placehold.co/180x34/f1f3f5/111827?text=Dummy+Logo"
              alt="Nopaperforms logo"
              className="crm-footer-middle-logo"
              loading="lazy"
            />
            <p>All Rights Reserved © 2026 NoPaperForms Solutions Limited</p>
          </div>
          <div className="crm-footer-middle-right">
            <span>Our Businesses</span>
            <div className="crm-footer-business-logos">
              <img src="https://placehold.co/92x26/f1f3f5/111827?text=Logo+1" alt="Business logo 1" loading="lazy" />
              <img src="https://placehold.co/92x26/f1f3f5/111827?text=Logo+2" alt="Business logo 2" loading="lazy" />
              <img src="https://placehold.co/92x26/f1f3f5/111827?text=Logo+3" alt="Business logo 3" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="crm-footer-bottom">
          <Link to="/">Privacy Policy</Link>
          <span>|</span>
          <Link to="/">Terms and Conditions</Link>
          <span>|</span>
          <Link to="/">Security &amp; Compliance</Link>
        </div>
      </footer>


      {/* Floating Chat Widget */}
      <div className="chat-widget-container">
        <div className="chat-tooltip">
          <div className="chat-tooltip-logo">
            <span className="logo-dot blue-dot" style={{ width: 6, height: 6 }}></span>
            <span className="logo-dot pink-dot" style={{ width: 6, height: 6, top: -2 }}></span>
            <span className="logo-dot yellow-dot" style={{ width: 6, height: 6, top: 2 }}></span>
          </div>
          <span style={{ marginLeft: 15 }}>Is growing enrollments your priority?</span>
        </div>
        <button className="chat-button">
          <MessageCircle size={28} fill="white" color="white" />
          <span className="notification-dot"></span>
        </button>
      </div>

    </div>
  );
};

export default Team;
