import './ITTeams.css';
import Header from '../components/Header';
import drive from "../assets/Feature-image-it-min.webp"
import drive1 from "../assets/screens-3-1-it-min-1.webp"
import srm from "../assets/SRM-.png"
import manipal from "../assets/Manipal.png"
import nmat from "../assets/NMAT-by-GMAC.png"
import lovely from "../assets/Lovely-Professional-University-Logo.png"
import imi from "../assets/IMI-2.png"
import raj from "../assets/rajashri-ghosh-it-min.webp"
import screen from "../assets/screens-2-1-it-min-_1_-1.webp"
import twitter from "../assets/Twitter-Log-Black.png"
import facebook from "../assets/facebook.png"
import linkedin from "../assets/linkedin.png"
import insta from "../assets/insta.jfif"
import youtube from "../assets/youtube.png"
import nopaperforms from "../assets/NoPaperForms-Logo-01.png"
import meritto from "../assets/meritto.png"
import collexo from "../assets/collexo-logo.png"
import uniapply from "../assets/uniapply-black.png"
import googleplay from "../assets/google-play-1.png"
import ios from "../assets/ios.png"
import supergrad from "../assets/Supergrad-Logo.jpg"
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';  
import { Home, User, Activity, Server, Share2, MonitorSmartphone, Cog, Settings, ArrowRightLeft, Users, Phone, MessageCircle } from 'lucide-react';



const ITTeams = () => {
  return (
    <div className="crm-sales-page">
      <Header />
         
      {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text">Crm Software For Sales Counseling Teams</span>
          </div>    

          <h1 className="hero-heading">
            A sales platform to super-<br/>charge sales velocity and<br />enroll more
          </h1>

          <p className="hero-subheading">
            Focus on what matters the most- conversions and productivity with our simple-to-use yet powerful platform that sales teams love using!
          </p>
        </div>

        <div className="crm-hero-form-container">
          <div className="crm-hero-form-card">
            <h2>See Meritto in Action</h2>
            <form className="demo-form">
              <div className="form-group">
                <input type="text" placeholder="Name *" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email Address *" required />
              </div>
              <div className="form-group phone-group">
                <select className="country-code" defaultValue="+91">
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
                <input type="tel" placeholder="Mobile Number *" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Organization Website *" required />
              </div>
              <button type="button" className="request-demo-btn">Request a Demo</button>
            </form>
          </div>
          {/* Side badge aligned to right of the screen */}
          <div className="side-badge">Get a Callback</div>
        </div>
      </main>

      {/* IT Solutions Section */}
      <section className="it-solutions-section">
        <div className="it-solutions-container">
          <h2>
            Our solutions are designed to make work faster and
            <br />
            informed, from a single secure place
          </h2>

          <div className="it-solutions-grid">
            <article className="it-solutions-card">
              <div className="it-solutions-icon-stack">
                <User size={40} strokeWidth={1.7} className="it-icon-main" />
                <Activity size={24} strokeWidth={1.7} className="it-icon-accent" />
              </div>
              <p>
                Streamline your
                <br />
                Admission Processes
                <br />
                instantly
              </p>
            </article>

            <article className="it-solutions-card">
              <div className="it-solutions-icon-stack">
                <Server size={40} strokeWidth={1.7} className="it-icon-main" />
                <Share2 size={24} strokeWidth={1.7} className="it-icon-accent" />
              </div>
              <p>
                Seamlessly integrate with
                <br />
                your existing ERP/SIS
              </p>
            </article>

            <article className="it-solutions-card">
              <div className="it-solutions-icon-stack">
                <MonitorSmartphone size={40} strokeWidth={1.7} className="it-icon-main" />
                <Cog size={24} strokeWidth={1.7} className="it-icon-accent" />
              </div>
              <p>
                Plug and Play
                <br />
                Integrations, when you
                <br />
                need it
              </p>
            </article>

            <article className="it-solutions-card">
              <div className="it-solutions-icon-stack">
                <Server size={40} strokeWidth={1.7} className="it-icon-main" />
                <Settings size={24} strokeWidth={1.7} className="it-icon-accent" />
              </div>
              <p>
                Leave behind server
                <br />
                maintenance woes
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* IT Showcase Section */}
      <section className="it-showcase-section">
        <div className="it-showcase-container">
          <div className="it-showcase-layout">
            <div className="it-showcase-image-wrap">
              <img
                src={drive}
                alt="IT workflow dashboard placeholder"
                className="it-showcase-image"
                loading="lazy"
              />
            </div>

            <div className="it-showcase-content">
              <h2>Drive faster outcomes with a connected IT workflow</h2>
              <p>
                Plan, track, and execute team operations from one place with complete visibility
                across requests, systems, and critical updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* It Admission section */}
      <section className="it-admission-section">
        <div className="it-admission-container">
          <h2>Streamline your Admission Process to do more</h2>
          <p>
            Pioneer your admission&apos;s technological transformation with Meritto. Streamline
            processes across Departments, Automate Workflows, equip and support your teams to do
            more even when they are on the move. Our solutions are easy to master, so you could
            get it up and running in no time.
          </p>

          <div className="it-admission-image-wrap">
            <img
              src={drive1}
              alt="Admission process dashboard placeholder"
              className="it-admission-image"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* IT Capabilities Cards Section */}
      <section className="it-capabilities-section">
        <div className="it-capabilities-container">
          <div className="it-capabilities-grid">
            <article className="it-capabilities-card">
              <div className="it-capability-icon-stack" aria-hidden="true">
                <User size={42} strokeWidth={1.7} className="it-capability-icon-main" />
                <Cog size={24} strokeWidth={1.7} className="it-capability-icon-accent" />
              </div>
              <h3>Drag and Drop Form Builder</h3>
              <p>
                Time&apos;s of the essence, so we make it easy for you to simply create stunning
                forms with a simple drag and drop interface. Add powerful validations, make changes
                on the go
              </p>
              <a href="/">Know More</a>
            </article>

            <article className="it-capabilities-card">
              <div className="it-capability-icon-stack" aria-hidden="true">
                <User size={42} strokeWidth={1.7} className="it-capability-icon-main" />
                <Cog size={24} strokeWidth={1.7} className="it-capability-icon-accent" />
              </div>
              <h3>Manage Users</h3>
              <p>
                Configure, Manage, and setup users instantly. Control how they can view or edit the
                data. Permission Driven Modules ensure that your data remains secure and under your
                control.
              </p>
              <a href="/">Know More</a>
            </article>

            <article className="it-capabilities-card">
              <div className="it-capability-icon-stack" aria-hidden="true">
                <User size={42} strokeWidth={1.7} className="it-capability-icon-main" />
                <Cog size={24} strokeWidth={1.7} className="it-capability-icon-accent" />
              </div>
              <h3>Monitor System Access</h3>
              <p>
                Keep your data secure with real time User Activity and Session Logs. The system
                tracks each and every activity and maintains secure logs.
              </p>
              <a href="/">Know More</a>
            </article>
          </div>
        </div>
      </section>

      {/*it-bandwidth-proof-section*/}
      <section className="it-bandwidth-proof-section">
        <div className="it-bandwidth-proof-container">
          <h2>
            IT Teams have optimized upto 70% of their bandwidth across these
            <br />
            institutions. Are your teams rightly equipped to begin?
          </h2>
          <a href="/" className="it-bandwidth-proof-link">Join them now!</a>

          <div className="it-bandwidth-logos">
            {[
              { name: 'SRM', image: srm },
              { name: 'MANIPAL', image: manipal },
              { name: 'NMAT', image: nmat },
              { name: 'IMI', image: imi },
              { name: 'LPU', image: lovely }
            ].map((logo) => (
              <div className="it-bandwidth-logo-item" key={logo.name}>
                <img src={logo.image} alt={`${logo.name} logo`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ERP Features Cards Section */}
      <section className="it-erp-features-section">
        <div className="it-erp-features-container">
          <div className="it-erp-features-grid">
            <article className="it-erp-feature-card">
              <div className="it-erp-feature-icon-stack" aria-hidden="true">
                <MonitorSmartphone size={42} strokeWidth={1.7} className="it-erp-feature-icon-main" />
                <ArrowRightLeft size={22} strokeWidth={1.8} className="it-erp-feature-icon-accent" />
              </div>
              <h3>Push Applicant Data</h3>
              <p>
                Push the final applicant data to your existing Student Information System based on
                the logic/trigger point you want to set in real time!
              </p>
            </article>

            <article className="it-erp-feature-card">
              <div className="it-erp-feature-icon-stack" aria-hidden="true">
                <MonitorSmartphone size={42} strokeWidth={1.7} className="it-erp-feature-icon-main" />
                <ArrowRightLeft size={22} strokeWidth={1.8} className="it-erp-feature-icon-accent" />
              </div>
              <h3>In Built JSON Validator</h3>
              <p>
                Want a more hands on approach? We&apos;ve got you covered. Simply paste your
                existing JSON and let the system take care of the validations.
              </p>
            </article>

            <article className="it-erp-feature-card">
              <div className="it-erp-feature-icon-stack" aria-hidden="true">
                <MonitorSmartphone size={42} strokeWidth={1.7} className="it-erp-feature-icon-main" />
                <ArrowRightLeft size={22} strokeWidth={1.8} className="it-erp-feature-icon-accent" />
              </div>
              <h3>Reverse ERP Integration</h3>
              <p>
                Push the final enrolment data back to Meritto and take advantage of the advanced
                Reports and Analytics to analyse the best enrolment source that&apos;s working for
                you.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Integrations Breeze Section */}
      <section className="it-erp-integration-section">
        <div className="it-erp-integration-container">
          <h2>Integrations as easy a breeze</h2>
          <p>
            Have multiple integrations to manage? No worries! As you expand your team&apos;s
            capabilities to do more, you could ensure that it&apos;s done seamlessly. Whether
            it&apos;s connecting to Google or Facebook for remarketing or your Exam, Payment,
            Marketing integrations, we empower you to transition the change productively while
            making it faster and smarter.
          </p>

          <div className="it-erp-image-wrap">
            <img
              src={screen}
              alt="Integrations dashboard placeholder"
              className="it-erp-image"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Integrations Cards Section */}
      <section className="it-integration-cards-section">
        <div className="it-integration-cards-container">
          <div className="it-integration-cards-grid">
            <article className="it-integration-card">
              <div className="it-integration-icon-stack" aria-hidden="true">
                <MonitorSmartphone size={40} strokeWidth={1.75} className="it-integration-icon-main" />
                <Users size={22} strokeWidth={1.75} className="it-integration-icon-accent" />
              </div>
              <h3>Lead Generation Websites</h3>
              <p>
                Integrate your third-party publishers/agencies and keep a real-time check of the
                leads they bring in!
              </p>
            </article>

            <article className="it-integration-card">
              <div className="it-integration-icon-stack" aria-hidden="true">
                <Phone size={40} strokeWidth={1.75} className="it-integration-icon-main" />
                <Activity size={22} strokeWidth={1.75} className="it-integration-icon-accent" />
              </div>
              <h3>Cloud Telephony Solutions</h3>
              <p>
                Seamlessly integrate all your cloud telephony providers so you get rid of having to
                switch switching platforms!
              </p>
            </article>

            <article className="it-integration-card">
              <div className="it-integration-icon-stack" aria-hidden="true">
                <Users size={40} strokeWidth={1.75} className="it-integration-icon-main" />
                <Settings size={22} strokeWidth={1.75} className="it-integration-icon-accent" />
              </div>
              <h3>Exam Vendor Integration</h3>
              <p>
                Versatile integrations with your exam partners for you to simplify the entire
                assessment to the enrollment cycle.
              </p>
            </article>
          </div>

          <div className="it-integration-cards-link-wrap">
            <a href="/" className="it-integration-cards-link">Know More &rarr;</a>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="it-testimonial-section">
        <div className="it-testimonial-container">
          <span className="it-testimonial-quote it-testimonial-quote--left">&#8220;</span>
          <span className="it-testimonial-quote it-testimonial-quote--right">&#8221;</span>
          <span className="it-testimonial-line it-testimonial-line--top" aria-hidden="true"></span>
          <span className="it-testimonial-line it-testimonial-line--bottom" aria-hidden="true"></span>
          <span className="it-testimonial-line it-testimonial-line--left" aria-hidden="true"></span>
          <span className="it-testimonial-line it-testimonial-line--right" aria-hidden="true"></span>

          <div className="it-testimonial-frame">
            <div className="it-testimonial-layout">
              <div className="it-testimonial-avatar-wrap">
                <img
                  src={raj}
                  alt="Testimonial profile"
                  className="it-testimonial-avatar"
                  loading="lazy"
                />
              </div>

              <div className="it-testimonial-content">
                <p>
                  Within the education sector, NPF has been able to provide tailored solutions to
                  store, nurture and convert leads and applicants into enrolments along with
                  providing game changing business and funnel insights. I heavily use the dashboards
                  and find it extremely useful in daily management of marketing and sales activities.
                </p>
                <p className="it-testimonial-author">
                  - Mr. Rajarshi Ghosh, General Manager - Brand &amp; Digital, RICE Group
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IT Routine Benefits Section */}
      <section className="it-routine-section">
        <div className="it-routine-container">
          <h2>Put ease at the center of your IT team&apos;s everyday routine</h2>
          <p>
            With Meritto for IT solution, you could equip them to continuously strengthen the
            backbone of your admissions
          </p>

          <div className="it-routine-grid">
            <article className="it-routine-item">
              <div className="it-routine-icon-stack" aria-hidden="true">
                <Users size={34} strokeWidth={1.75} className="it-routine-icon-main" />
                <Settings size={18} strokeWidth={1.75} className="it-routine-icon-accent" />
              </div>
              <h3>Unify all your Admission&apos;s activity</h3>
              <p>Streamline processes across departments, Automate workflows and do more</p>
            </article>

            <article className="it-routine-item">
              <div className="it-routine-icon-stack" aria-hidden="true">
                <Share2 size={34} strokeWidth={1.75} className="it-routine-icon-main" />
                <ArrowRightLeft size={18} strokeWidth={1.75} className="it-routine-icon-accent" />
              </div>
              <h3>No Pesky Integrations</h3>
              <p>Make all Payment, Exam, Remarketing and Telephony integrations quick and easy</p>
            </article>

            <article className="it-routine-item">
              <div className="it-routine-icon-stack" aria-hidden="true">
                <User size={34} strokeWidth={1.75} className="it-routine-icon-main" />
                <Cog size={18} strokeWidth={1.75} className="it-routine-icon-accent" />
              </div>
              <h3>Advanced User Management</h3>
              <p>Control and Monitor your User&apos;s to provide a seamless experiences</p>
            </article>

            <article className="it-routine-item">
              <div className="it-routine-icon-stack" aria-hidden="true">
                <Users size={34} strokeWidth={1.75} className="it-routine-icon-main" />
                <Activity size={18} strokeWidth={1.75} className="it-routine-icon-accent" />
              </div>
              <h3>Make Collaboration quick and easy</h3>
              <p>Make interaction between departments and teams efficient and real-time</p>
            </article>

            <article className="it-routine-item">
              <div className="it-routine-icon-stack" aria-hidden="true">
                <Settings size={34} strokeWidth={1.75} className="it-routine-icon-main" />
                <User size={18} strokeWidth={1.75} className="it-routine-icon-accent" />
              </div>
              <h3>Ease of Administration</h3>
              <p>No heavy lifting makes you want to focus more on things that matter for your Institution</p>
            </article>

            <article className="it-routine-item">
              <div className="it-routine-icon-stack" aria-hidden="true">
                <Server size={34} strokeWidth={1.75} className="it-routine-icon-main" />
                <Share2 size={18} strokeWidth={1.75} className="it-routine-icon-accent" />
              </div>
              <h3>Hassle-free connect to SIS and ERPs</h3>
              <p>Bring in more ease and access while connecting your existing systems with the platform!</p>
            </article>
          </div>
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
            <a href="/" className="crm-bottom-cta-btn">
              Schedule a demo <span>&rsaquo;</span>
            </a>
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
                loading="lazy" />
              </a>
              <a href="https://www.instagram.com/?hl=en" aria-label="Instagram"><img
                src={insta}
                alt="Instagram"
                className="crm-footer-social-icon"
                loading="lazy" />
              </a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><img
                src={youtube}
                alt="Youtube"
                className="crm-footer-social-icon"
                loading="lazy" />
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

export default ITTeams;
