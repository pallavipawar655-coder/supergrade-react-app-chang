import React from 'react';
import './Coaching.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import brandLogo from '../Images/brand-logo.svg';
import linkedinIcon from '../assets/linkedin.png';
import twitterIcon from '../assets/Twitter-Log-Black.png';
import facebookIcon from '../assets/facebook.png';
import instagramIcon from '../assets/insta.jfif';
import youtubeIcon from '../assets/youtube.png';
import googlePlayIcon from '../assets/google-play-1.png';
import iosIcon from '../assets/ios.png';
import { Home, Lock, Users, Settings, Search, Bell, MapPin, CreditCard, MessageCircle, MoreHorizontal, Upload, PlusCircle, Download, FileText, RefreshCcw, Eye, ArrowRightLeft, Menu, Mail, History, MonitorSmartphone, Filter, Cog, Server, Activity, Share2, Clock, Phone, Plus, MessageSquare, ChevronRight, User } from 'lucide-react';

const trustedInstitutions = [
  'coursera',
  'SRM',
  'Adda247',
  'MIT WPU',
  'GMAC NMAT Exam',
  'VMC',
  'XLRI',
  'Physics Wallah',
  'APU',
  'BITS Pilani Digital',
  "Orchids The International School",
  'Dibber',
  'IIMB',
  'AUE',
  'KIIT',
  'Ashoka University',
  'LPU',
  'SPJIMR',
  'MDI Gurgaon',
  'IMI',
  'Shiv Nadar University',
  'SLIIT',
  'Plaksha University',
  'Woxsen University',
];

const crmHighlights = [
  'Automated & Instant Data Exchange',
  'Real Time Allocation',
  'Center Wise Visibility',
  'Team Hierarchy Management',
  'Advanced Reports & Analytics',
  '360° Communication & Nurturing',
  'Inbuilt Payment Collection Platform',
];

const reportingHighlights = [
  'Centralized Center Wise Reports',
  '100+ Advanced Dashlets',
  'Drag & Drop Report Builder',
  'Track Agent & Counselor Performance',
  'Comparative Benchmarking',
  'Finance Dashboard',
];

const leadAllocationHighlights = [
  'Real Time Dynamic Lead Allocation',
  'Decreased Response Time',
  'Custom Logics based on signals/interest',
  'Real Time Reports & Analytics',
];

const automationHighlights = [
  'Drip Marketing Workflows',
  'Automated Student Journey',
  'Hyper Personalized Communication',
  'In Depth Analytics',
];

const paymentHighlights = [
  'Conditional Workflow Builder',
  'Multiple Payment Modes',
  'Automated Receipt/Invoicing',
  'Instant Financing (No Cost and Interest based EMIs)',
  'One View Reconciliation Dashboard',
  'Finance Dashboard',
];

const optimizationHighlights = [
  'Real Time Performance Tracking',
  'Counselor Productivity Reports',
  'Missed Opportunity Analysis',
  'Center Wise, Team Wise Reports',
];

const studentPortalHighlights = [
  'One View Dashboard',
  'Query Management System',
  'E-commerce Platform',
  'Instant Notifications',
];

const leadCentralizationHighlights = [
  'No manual data exchange',
  'Complete Visibility and Control',
  'Student Journey Mapping',
  'Center wise Restricted Access',
];

const communicationHighlights = [
  'Email, SMS Templates',
  'Remarketing Connectors',
  'WhatsApp Business API',
  'Niaa - AI Chatbot',
];

const engagementHighlights = [
  'Engage one-on-one with WhatsApp Live Chat',
  'Scale outreach with voice broadcast campaigns',
  'Get real-time notifications on critical student actions',
  'Provide 24/7 support to prospective students',
];

const segmentationCards = [
  {
    title: 'SEGMENT 1',
    course: 'Physics',
    locality: 'Delhi',
    leads: '1531',
    verified: '731',
  },
  {
    title: 'SEGMENT 2',
    course: 'GMAT Prep',
    locality: 'Chandigarh',
    leads: '1203',
    verified: '650',
  },
];

const paymentManagementHighlights = [
  'Collect fees through multiple payment modes',
  'Access a comprehensive financial dashboard',
  'Auto-debit fees on due dates',
  'Simplify reconciliation and settlements',
];

const financingHighlights = [
  'Secure the full fee upfront',
  'Boost enrollment and retain students',
];

const Team = () => {
  return (
    <div className="crm-sales-page">
      <Header />

      {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <h1 className="hero-heading">
            CRM for Coaching &amp; Multi-Center
            <br />
            Training Institutes
          </h1>

          <p className="hero-subheading">
            #1 Enrollment CRM designed to help you scale your coaching business. Keep a
            tight control over day to day center operations and grow your enrollments
            with complete visibility of the student journey
          </p>
          <div className="crm-hero-highlights">
            {crmHighlights.map((feature) => (
              <div key={feature} className="crm-scale-feature">
                <span className="crm-scale-feature-icon">&#10003;</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="crm-hero-form-container">
          <div className="crm-hero-form-card">
            <h2>See our Coaching CRM in Action</h2>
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

      {/* Teams-efforts Section */}
      {/* FAQ Section */}
      <section className="crm-faq-section">
        <div className="crm-faq-container crm-sales-video-container">
          <div className="crm-trust-block">
            <h2 className="crm-trust-heading">
              Trusted and <span className="crm-trust-heart">&#10084;</span> by leading Coaching &amp; Training Institutions!
            </h2>
            <div className="crm-trust-grid">
              {trustedInstitutions.map((institution) => (
                <div key={institution} className="crm-trust-logo">
                  <span>{institution}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="crm-scale-block">
            <span className="crm-scale-pill">SCALE YOUR BUSINESS</span>
            <h2 className="crm-scale-heading">
              Enhance Student Enrollment &amp; Engagement with our Coaching &amp;
              Multi-Center Training Institutes CRM
            </h2>
            <p className="crm-scale-copy">
              Leverage our comprehensive CRM platform designed specifically for coaching
              and multi-center training institutions, providing you with a deep dive into
              branch-specific operations. Streamline your team collaboration across
              different centers, centralizing data for effective student nurturing,
              <span className="crm-scale-link"> upselling</span>, and retention. With our
              user-friendly tools, you can ensure minimal drop-off rates and maximize
              student retention, boosting conversion rates. Deliver an outstanding
              experience that resonates with your brand and drives enrollments.
            </p>
            <div className="crm-scale-features">
              {crmHighlights.map((feature) => (
                <div key={feature} className="crm-scale-feature">
                  <span className="crm-scale-feature-icon">&#10003;</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <div className="crm-scale-image-wrap">
              <img
                src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Empower-your-team-copy-3-1-1.png"
                alt="Coaching and Multi-Center Training Institutes CRM overview"
                className="crm-scale-image"
                loading="lazy"
              />
            </div>
            <div className="crm-reporting-block">
              <span className="crm-reporting-pill">ROBUST REPORTING ENGINE</span>
              <h2 className="crm-reporting-heading">
                Get in depth visibility across centers and geographies
              </h2>
              <p className="crm-reporting-copy">
                360° Visibility with insight-driven Dashboards. Stay on top of your
                center wise performance with robust
                <span className="crm-scale-link"> Reports &amp; Analytics</span>. Identify
                the best performing courses, the bottlenecks, and take strategic calls
                in real time.
              </p>
              <div className="crm-reporting-features">
                {reportingHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            <div className="crm-reporting-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/lead-funnel-1.png"
                  alt="Get in depth visibility across centers and geographies"
                  className="crm-reporting-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-cross-sell-block">
              <span className="crm-scale-pill">CROSS SELL SIGNALS</span>
              <h2 className="crm-scale-heading">
                Empower your team by unlocking Cross-sell Opportunities
              </h2>
              <p className="crm-scale-copy">
                Intuitive AI features built into Meritto&apos;s purpose-built CRM for
                Coaching Business enables you to identify cross sell signals and create
                opportunities. Sell more courses by smartly identifying the student&apos;s
                intent. This serves as an opportunity to enroll candidates who have
                benefitted from a previous course into a new one relevant to their field
                of study.
              </p>
              <a href="/" className="crm-cross-sell-link">
                Know more <span>&rarr;</span>
              </a>
              <div className="crm-cross-sell-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Flow-2-copy-1-1.png"
                  alt="Empower your team by unlocking Cross-sell Opportunities"
                  className="crm-cross-sell-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-allocation-block">
              <h2 className="crm-reporting-heading">
                Dynamically Allocate Leads to and within Centers
              </h2>
              <p className="crm-reporting-copy">
                Assign right students to the right counselors based on signals and their
                interest area either in a round robin manner or dynamically, based on your
                preferred custom logic. This can be done manually or completely automated
                at both, center level or group level. Whether you have center wise
                nurturing teams or a centralized group level nurturing team, automatically
                allocate all incoming teams as per your requirements with the drag and
                drop allocation logic builder. Intelligent nudges built into the platform
                decrease your response time and ensures that your team intervenes, at the
                right time!
              </p>
              <div className="crm-allocation-highlights">
                {leadAllocationHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know More <span>&rarr;</span>
              </a>
              <div className="crm-allocation-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/6-5-1.png"
                  alt="Dynamically Allocate Leads to and within Centers"
                  className="crm-allocation-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-automation-block">
              <span className="crm-scale-pill">GROW YOUR CONVERSIONS</span>
              <h2 className="crm-scale-heading">
                Create Powerful Automation Flows &amp; run your conversions on Auto Pilot
              </h2>
              <p className="crm-scale-copy">
                Optimize your inquiry to enrollment rate by analysing student&apos;s
                interests &amp; tracking their decision-making process. Create powerful
                <span className="crm-scale-link"> Marketing Automation</span> workflows to
                nurture each student based on their current stage in the enrollment
                journey. Intelligent nudges help you automate daily tasks by
                automatically nudging the students to the next step, even while your team
                is on leave.
              </p>
              <div className="crm-automation-highlights">
                {automationHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="crm-automation-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/POWERFUL-AUTOMATIONS-copy-3-1.png"
                  alt="Create Powerful Automation Flows and run your conversions on Auto Pilot"
                  className="crm-automation-image"
                  loading="lazy"
                />
                <h3 className="crm-automation-caption">
                  Create Powerful Automation Flows &amp; run your conversions on Auto Pilot
                </h3>
              </div>
            </div>
            <div className="crm-payment-block">
              <span className="crm-reporting-pill">UNIFIED PAYMENT STACK</span>
              <h2 className="crm-reporting-heading">Create Powerful Payment Workflows</h2>
              <p className="crm-reporting-copy">
                Create conditional payment workflows right from the inbuilt payment
                manager and collect any type of fee within seconds. Configure discounts,
                create simplified payment plans, and launch new programs/offerings in
                just a few clicks.
              </p>
              <div className="crm-payment-highlights">
                {paymentHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know more <span>&rarr;</span>
              </a>
              <div className="crm-payment-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/7-4-1.png"
                  alt="Unified Payment Stack Create Powerful Payment Workflows"
                  className="crm-payment-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-optimization-block">
              <span className="crm-scale-pill">REAL TIME OPTIMIZATION</span>
              <h2 className="crm-scale-heading">
                Measure, Benchmark, &amp; Enhance the productivity of your teams
              </h2>
              <p className="crm-scale-copy">
                360° Visibility with insight-driven Dashboards. Stay on top of your team
                wise performance with robust Reports &amp; Analytics. Identify the best
                performing sales agents, the bottlenecks, and take strategic calls in
                real time.
              </p>
              <div className="crm-optimization-highlights">
                {optimizationHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="crm-optimization-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/8-4-1.png"
                  alt="Real Time Optimization Measure, Benchmark, and Enhance the productivity of your teams"
                  className="crm-optimization-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-portal-block">
              <span className="crm-reporting-pill">STUDENT ENROLLMENT PORTAL</span>
              <h2 className="crm-reporting-heading">One Unified Platform for Students</h2>
              <p className="crm-reporting-copy">
                Empower your candidates to keep a track of their end-to-end journey with
                a highly configurable centralized dashboard. Improve student experience
                and increase retention at every step with a single view dashboard to
                apply, track, communicate, and purchase more courses.
              </p>
              <div className="crm-portal-highlights">
                {studentPortalHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know more <span>&rarr;</span>
              </a>
              <div className="crm-portal-visual">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/One-Unified-Platform-for-Students-1-1-1.png"
                  alt="Student Enrollment Portal One Unified Platform for Students"
                  className="crm-portal-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-centralization-block">
              <span className="crm-scale-pill">Lead Centralization</span>
              <h2 className="crm-scale-heading">Centralize your Leads across sources</h2>
              <p className="crm-scale-copy">
                Centralize all your leads on a unified platform capture walk-ins as well
                as all leads generated via offline activities across centers and cities.
                Meritto&apos;s Lead Centralization Module eliminates duplicity and helps you
                visualize complete student history in real time. Data across centers is
                automatically visible to the HQ without any manual data exchange. Capture
                leads in real time for all your online and paid lead generation sources,
                incoming calls, social media, digital agencies and more. Allow different
                centers to upload offline data directly to the centralized repository.
              </p>
              <div className="crm-centralization-highlights">
                {leadCentralizationHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know more <span>&rarr;</span>
              </a>
              <div className="crm-centralization-visual">
                <div className="crm-centralization-copy-side">
                  <div className="crm-centralization-pill">All Leads Centralised</div>
                </div>
                <div className="crm-centralization-network">
                  <div className="crm-centralization-icons">
                    {['Offline', 'Online', 'Calls', 'Chat', 'API', 'Email/SMS', 'Social'].map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="crm-centralization-card-stack">
                    <div className="crm-centralization-card front">
                      <strong>Candidate</strong>
                      <span>Email: demo@example.com</span>
                      <span>Mobile: +91 ******23</span>
                      <span>Added On: 29 Apr 2021</span>
                    </div>
                    <div className="crm-centralization-card back-one" />
                    <div className="crm-centralization-card back-two" />
                  </div>
                </div>
              </div>
            </div>
            <div className="crm-communication-block">
              <span className="crm-scale-pill">Personalized Communication</span>
              <h2 className="crm-scale-heading">360° communication with your prospects</h2>
              <p className="crm-scale-copy">
                Unify your communication across centers and further strengthen your brand
                positioning. Create centralized communication repositories and allow
                centers to personalize communication across multiple channels in a
                targeted manner. Empower your teams to engage with your prospects
                wherever they are via Emails, SMS, WhatsApp, Outbound Calls and more.
                Run hyper targeted ads via inbuilt Google and Facebook remarketing
                connectors. You can also track everyday progress with real-time analytics
                and accordingly, optimize your communications.
              </p>
              <div className="crm-communication-highlights">
                {communicationHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know More <span>&rarr;</span>
              </a>
              <div className="crm-communication-visual">
                <div className="crm-communication-ring">
                  <div className="crm-communication-center">Student</div>
                  {['WhatsApp', 'Email', 'SMS', 'Push Notification', 'Cloud Telephony', 'Facebook', 'Google', 'Instagram'].map((channel, index) => (
                    <span
                      key={channel}
                      className={`crm-communication-node node-${index + 1}`}
                    >
                      {channel}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="crm-engagement-block">
              <h2 className="crm-scale-heading">
                Boost conversions with Modern Engagement Tools
              </h2>
              <p className="crm-scale-copy">
                Connect, communicate, and convert more with a powerful set of innovative
                solutions to boost student engagement and drive enrollment growth.
              </p>
              <div className="crm-engagement-highlights">
                {engagementHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know More <span>&rarr;</span>
              </a>
              <div className="crm-engagement-visual">
                <div className="crm-engagement-template">
                  <div className="crm-engagement-template-header">
                    <span>Manage Communication Template</span>
                    <div className="crm-engagement-header-actions">
                      <span>Search by</span>
                      <span>Filter</span>
                      <span>Create lead Template</span>
                    </div>
                  </div>
                  <div className="crm-engagement-table">
                    <div className="crm-engagement-row header">
                      <span>Template Name</span>
                      <span>Campaign Type</span>
                      <span>Applicable For</span>
                    </div>
                    {[
                      ['Lead Creation', 'Voice Broadcast', 'Raw Data'],
                      ['Payment Reminder', 'Voice Broadcast', 'Leads'],
                      ['Webinar Announcement', 'Voice Broadcast', 'Raw Data'],
                      ['Course Details', 'Email', 'Leads'],
                    ].map((row) => (
                      <div key={row[0]} className="crm-engagement-row">
                        {row.map((cell) => (
                          <span key={cell}>{cell}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="crm-engagement-menu">
                  {['Email', 'SMS', 'WhatsApp', 'WhatsApp Business', 'Notification', 'Voice Broadcast'].map((item) => (
                    <div
                      key={item}
                      className={`crm-engagement-menu-item ${item === 'Voice Broadcast' ? 'active' : ''}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="crm-segmentation-block">
              <span className="crm-scale-pill">Target Right</span>
              <h2 className="crm-scale-heading">Smart Segmentation</h2>
              <p className="crm-scale-copy">
                Create strategic targeted segments based on your prospect&apos;s course
                preference, location, scores, demographic information, or any other
                attribute as desired. Use these segments in your Drip Marketing
                Workflows, nurturing funnels, and counselor allocation to provide a
                delightful student experience and run personalized nurturing campaigns.
              </p>
              <div className="crm-segmentation-visual">
                <div className="crm-segmentation-copy" />
                <div className="crm-segmentation-cards-wrap">
                  <div className="crm-segmentation-select">Centre 2</div>
                  <div className="crm-segmentation-cards">
                    {segmentationCards.map((card) => (
                      <div key={card.title} className="crm-segmentation-card">
                        <div className="crm-segmentation-avatars" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <h3>{card.title}</h3>
                        <p>Course : {card.course}</p>
                        <p>Locality: {card.locality}</p>
                        <div className="crm-segmentation-stats">
                          <div>
                            <span>Leads</span>
                            <strong>{card.leads}</strong>
                          </div>
                          <div>
                            <span>Verified</span>
                            <strong>{card.verified}</strong>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="crm-drip-block">
              <span className="crm-scale-pill">Drip Marketing</span>
              <h2 className="crm-scale-heading">Run Targeted Campaigns</h2>
              <p className="crm-scale-copy">
                Run hyper-targeted campaigns straight from your CRM. Send relevant
                content to students based on the courses they have shown their interest
                in, on the channels of their choice. Create and Park course specific
                templates for each segment and ensure uniform brand communication across
                your group. Map how your candidate interacts with your coaching centers
                to ensure that the directed communication reaches them.
              </p>
              <div className="crm-drip-visual">
                <div className="crm-drip-segment">
                  <div className="crm-drip-avatar" />
                  <strong>Segment 1</strong>
                  <span>Interest : CAT</span>
                  <span>Intent : High</span>
                </div>
                <div className="crm-drip-mailer">
                  <div className="crm-drip-mail-icon">&#9993;</div>
                  <div className="crm-drip-line short" />
                  <div className="crm-drip-line" />
                  <div className="crm-drip-line" />
                  <div className="crm-drip-line" />
                  <div className="crm-drip-target">
                    <span>For</span>
                    <strong>CAT</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="crm-payment-management-block">
              <span className="crm-scale-pill">Payment Management</span>
              <h2 className="crm-scale-heading">
                Simplify fee management with an in-built payment platform
              </h2>
              <p className="crm-scale-copy">
                Whether it&apos;s automating fee collection and settlements, offering
                multiple payment options, collecting fees upfront, optimizing cash flow,
                or parent communication, it covers everything.
              </p>
              <div className="crm-payment-management-highlights">
                {paymentManagementHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know More <span>&rarr;</span>
              </a>
              <div className="crm-payment-management-visual">
                <div className="crm-payment-dashboard">
                  <div className="crm-payment-dashboard-header">
                    <span>Payment Dashboard</span>
                  </div>
                  <div className="crm-payment-dashboard-cards">
                    <div><strong>1,456,023</strong><span>Total Revenue</span></div>
                    <div><strong>14,503</strong><span>Courses Sold</span></div>
                    <div><strong>80,654</strong><span>Due Settlement</span></div>
                  </div>
                </div>
                <div className="crm-payment-phone">
                  <div className="crm-payment-phone-head">Hi Deepak,</div>
                  <div className="crm-payment-phone-amount">Rs 150,000/-</div>
                  <div className="crm-payment-phone-option active">Pay Now</div>
                  <div className="crm-payment-phone-option">Debit Card &amp; Credit Card</div>
                  <div className="crm-payment-phone-option">Net Banking</div>
                  <div className="crm-payment-phone-option">UPI</div>
                  <button type="button" className="crm-payment-phone-next">Next</button>
                </div>
              </div>
            </div>
            <div className="crm-financing-block">
              <span className="crm-scale-pill">Financing</span>
              <h2 className="crm-scale-heading">Offer flexible EMI payment options</h2>
              <p className="crm-scale-copy">
                Eliminate the financial barriers for students and parents by enabling
                them to pay fees through short-term EMIs. And collect the upfront fee on
                day 1 from our loan partners, ensuring financial stability for your
                organization.
              </p>
              <div className="crm-financing-highlights">
                {financingHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Know more <span>&rarr;</span>
              </a>
              <div className="crm-financing-visual">
                <div className="crm-financing-panel">
                  <div className="crm-financing-row top">
                    <div className="crm-financing-box wide">
                      <strong>Personal Details</strong>
                      <span>Pritam</span>
                      <span>+91 903462XXXX</span>
                      <span>APPLXXXX</span>
                    </div>
                    <div className="crm-financing-box">
                      <strong>Order Summary</strong>
                      <span>Net Payable Amount</span>
                      <span>Rs 1,00,000.0</span>
                    </div>
                  </div>
                  <div className="crm-financing-row bottom">
                    <div className="crm-financing-box wider">
                      <strong>Payment Options</strong>
                      <div className="crm-financing-tabs">
                        <span className="active">Pay Now</span>
                        <span>Monthly EMI</span>
                      </div>
                      <div className="crm-financing-emi-grid">
                        <span>6 Monthly EMI</span>
                        <span>12 Monthly EMI</span>
                        <span>18 Monthly EMI</span>
                        <span>24 Monthly EMI</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="crm-report-builder-block">
              <span className="crm-scale-pill">Report Builder</span>
              <h2 className="crm-scale-heading">Create your own Reports</h2>
              <p className="crm-scale-copy">
                Meritto&apos;s Report Builder allows you to create customized reports in
                just a click. Drag and Drop metrics, define multiple level dependencies,
                apply key filters, and visualize your data across centers/sub-centers
                like never before.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                Create Pivot style of reports like Group Level Source Wise Performance
                Analysis, Center Wise Locality Analysis, Source Wise Pipeline and more.
              </p>
              <div className="crm-report-builder-visual">
                <div className="crm-report-builder-panel">
                  {['Metrics', 'Row', 'Columns', 'Filter'].map((item) => (
                    <div key={item} className="crm-report-builder-item">
                      <strong>{item}</strong>
                      <span>Add attribute to your report</span>
                    </div>
                  ))}
                  <div className="crm-report-builder-tags">
                    <span>Device</span>
                    <span>Lead Counselors</span>
                    <span>Lead Stage</span>
                  </div>
                </div>
                <div className="crm-report-builder-filters">
                  <strong>List of filters</strong>
                  <div className="crm-report-builder-search">Search filters here...</div>
                  {['Lead', 'Application', 'Payment', 'Admin'].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="crm-benchmarking-block">
              <span className="crm-scale-pill">Growth Tracking</span>
              <h2 className="crm-scale-heading">Comparative Benchmarking</h2>
              <p className="crm-scale-copy">
                Benchmark the performance of individual centers/sub-centers with Real
                Time Benchmarking Dashboards. Identify the best performing centers and
                track the aggregated progress total tests taken, total students enrolled,
                total revenue share of all the courses. Get insights on what courses are
                performing the best and where you need the additional push.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                Compare trends and numbers over time to enable enhanced strategic
                planning and improved efficient options to adapt and reflect on realities
                and needs.
              </p>
              <div className="crm-benchmarking-visual">
                <div className="crm-benchmarking-chart bar">
                  <div className="crm-benchmarking-bars">
                    <span style={{ height: '38%' }} />
                    <span style={{ height: '64%' }} />
                    <span style={{ height: '28%' }} />
                    <span style={{ height: '56%' }} />
                    <span style={{ height: '78%' }} />
                  </div>
                </div>
                <div className="crm-benchmarking-chart pie">
                  <div className="crm-benchmarking-pie" />
                </div>
              </div>
            </div>
            <div className="crm-mobile-block">
              <span className="crm-scale-pill">Mobile CRM</span>
              <h2 className="crm-scale-heading">Mobile CRM for your on ground teams</h2>
              <p className="crm-scale-copy">
                Whether your counselors are working from home, on the ground, at events
                or on campus connects, everything they need to do to contextually engage
                candidates is just a tap away.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                From accessing and updating leads, making calls, adding voice notes or
                follow-ups to tracking visits and sending emails, SMS or WhatsApp in a
                single click your counselors can do all that and much more with the
                Meritto Mobile App.
              </p>
              <a href="/" className="crm-cross-sell-link">
                Know More <span>&rarr;</span>
              </a>
              <div className="crm-mobile-visual">
                <div className="crm-mobile-glow" />
                <div className="crm-mobile-phone main">
                  <div className="crm-mobile-notch" />
                  <div className="crm-mobile-screen">
                    <div className="crm-mobile-topbar">Hi Rohan</div>
                    <div className="crm-mobile-menu">
                      <span>Dashboard</span>
                      <span>Leads Manager</span>
                      <span>Application Manager</span>
                      <span>Campaign Manager</span>
                      <span>Settings</span>
                    </div>
                  </div>
                </div>
                <div className="crm-mobile-phone secondary">
                  <div className="crm-mobile-notch" />
                  <div className="crm-mobile-screen">
                    <div className="crm-mobile-topbar">Admin Dashboard</div>
                    <div className="crm-mobile-funnel">
                      <span className="blue">1856</span>
                      <span className="orange">1130</span>
                      <span className="green">520</span>
                      <span className="red">220</span>
                      <span className="purple">45</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h2>A Quick Guide to Coaching and Training Center CRM</h2>
          <p>
            Still uncertain about our CRM solution&apos;s capabilities? See how it can
            enhance your operations, offer a panoramic view of your student&apos;s journey,
            and boost enrollments! Dive into our brief yet enlightening video hosted by
            a seasoned enrollment expert, who will showcase the game-changing features
            of our powerful tool. Don&apos;t miss this insightful journey!
          </p>
          <div className="crm-sales-video-frame">
            <iframe
              src="https://www.youtube.com/embed/0icRHOGRvI0"
              title="A Quick Guide to Coaching and Training Center CRM"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to frequently asked questions about Meritto&apos;s CRM for Coaching &amp; Multi-Center Training Institutes.</p>

          <div className="crm-faq-list">
            {[
              'What is a CRM for coaching?',
              "What are the key features of Meritto's Coaching CRM?",
              'What role does an effective CRM play for coaching and training centers?',
              'How does Meritto automate the enrollment process for the coaching industry?',
              'Can Meritto Coaching CRM integrate with learning management systems, payment gateways, and marketing tools?',
              'Why do leading coaching & training Institutes organizations trust Meritto?',
              "What makes Meritto's Coaching CRM different from generic CRM software?",
              'How can a CRM help coaching/training institutes manage the number of inquiries?',
              "How to get started with Meritto's CRM for coaching and training center?",
              'How does Meritto use AI to optimize enrollments across multiple centers?',
              "How does Meritto's AI engine assist in cross-selling and upselling opportunities for coaching centers?"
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
            <p>Know how you could equip your teams to be more productive with our purpose-built solution and grow your enrollments like never before.</p>
          </div>
          <div className="crm-bottom-cta-divider"></div>
          <div className="crm-bottom-cta-action">
            <a href="/" className="crm-bottom-cta-btn">
              Schedule a demo <span>&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
};

export default Team;
