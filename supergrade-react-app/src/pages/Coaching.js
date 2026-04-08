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
  'Real-Time Allocation',
  'Center-Wise Visibility',
  'Team Hierarchy Management',
  'Advanced Reports & Analytics',
  '360° Communication & Nurturing',
  'Inbuilt Payment Collection Platform',
];

const reportingHighlights = [
  'Centralized Center-Wise Reports',
  '100+ Advanced Dashlets',
  'Drag & Drop Report Builder',
  'Track Agent & Counselor Performance',
  'Comparative Benchmarking',
  'Finance Dashboard',
];

const leadAllocationHighlights = [
  'Real-Time Dynamic Lead Allocation',
  'Reduced Response Time',
  'Custom Logic Based on Signals & Interests',
  'Real-Time Reports & Analytics',
];

const automationHighlights = [
  'Drip Marketing Workflows',
  'Automated Student Journey',
  'Hyper-Personalized Communication',
  'In-Depth Analytics',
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
  'Real-Time Performance Insights',
  'Advanced Counselor Productivity Analytics',
  'Opportunity Gap Identification',
  'Center-wise & Team-wise Performance Reports',
];

const studentPortalHighlights = [
  '360° Unified Student Dashboard',
  'Intelligent Query & Communication Hub',
  'Built-in Course Commerce Platform',
  'Instant Alerts & Smart Notifications',
];

const leadCentralizationHighlights = [
  'Zero Manual Data Transfers',
  'Complete Visibility & Control',
  'End-to-End Student Journey Tracking',
  'Secure Center-wise Access Management',
];

const communicationHighlights = [
  'Omnichannel Communication (Email, SMS, WhatsApp & Calls)',
  'Centralized Messaging with Local Personalization',
  'Smart Retargeting with Built-in Ad Integrations',
  'Real-Time Analytics & Communication Optimization',
];

const engagementHighlights = [
  'Real-Time WhatsApp Live Chat Engagement',
  'Scalable Voice Broadcast Campaigns',
  'Instant Alerts on Key Student Actions',
  '24/7 Automated Support for Prospects',
];

const segmentationHighlights = [
  'Advanced Audience Segmentation',
  'Personalized Drip & Nurturing Campaigns',
  'Intelligent Counselor Allocation',
  'Data-Driven Engagement Strategies',
];

const dripCampaignHighlights = [
  'Hyper-Personalized Campaign Execution',
  'Multi-Channel Content Delivery',
  'Course-Specific Campaign Templates',
  'End-to-End Interaction Tracking',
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
  'Enable auto-debit on due dates',
  'Streamline reconciliation and settlements',
];

const financingHighlights = [
  'Secure the full fee upfront',
  'Boost enrollments and improve student retention',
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
            #1 Enrollment CRM by Supergrade designed to help you scale your coaching
            business. Take full control of day-to-day center operations and boost your
            enrollments with complete visibility across the entire student journey.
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
              Trusted and <span className="crm-trust-heart">&#10084;</span> by leading Coaching &amp; Training Institutions, powered by Supergrade!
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
              Enhance Student Enrollment &amp; Engagement with Supergrade CRM for
              Coaching &amp; Multi-Center Training Institutes
            </h2>
            <p className="crm-scale-copy">
              Leverage Supergrade&apos;s powerful CRM platform, purpose-built for coaching
              and multi-center training institutes. Gain complete visibility into
              branch-wise operations while seamlessly managing teams across multiple
              centers. Centralize your data to enable smarter student nurturing,
              effective upselling, and improved retention.
            </p>
            <p className="crm-scale-copy">
              With Supergrade&apos;s intuitive and user-friendly tools, reduce drop-offs,
              maximize student retention, and boost your conversion rates. Deliver a
              seamless and engaging experience that strengthens your brand and drives
              consistent enrollments.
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
              <span className="crm-reporting-pill">Robust Reporting Engine by Supergrade</span>
              <h2 className="crm-reporting-heading">
                Gain deep visibility across all your centers and geographies with Supergrade&apos;s insight-driven dashboards.
              </h2>
              <p className="crm-reporting-copy">
                360° Visibility with insight-driven Dashboards. Stay on top of your
                center-wise performance using powerful reports and analytics. Identify
                top-performing courses, uncover bottlenecks, and make data-driven
                decisions in real time.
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
                Empower Your Team by Unlocking Cross-Sell Opportunities with Supergrade
              </h2>
              <p className="crm-scale-copy">
                Supergrade&apos;s intelligent, AI-powered CRM is designed specifically for
                coaching businesses, helping you identify cross-sell opportunities with
                ease. Leverage smart insights to understand student intent and recommend
                the right courses at the right time.
              </p>
              <p className="crm-scale-copy">
                Maximize your enrollments by guiding students toward relevant programs
                based on their past learning journey. Turn satisfied learners into
                repeat enrollments by offering courses that align perfectly with their
                goals and interests.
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
                Dynamically Allocate Leads Across Centers with Supergrade
              </h2>
              <p className="crm-reporting-copy">
                Supergrade&apos;s intelligent CRM enables you to assign the right students
                to the right counselors based on their interests and behavioral signals.
                Whether using round-robin distribution or custom allocation logic, you
                can ensure optimal lead assignment tailored to your workflow.
              </p>
              <p className="crm-reporting-copy">
                Automate or manage allocations at both center and group levels with
                ease. Whether you operate center-specific teams or a centralized
                nurturing team, Supergrade&apos;s drag-and-drop allocation builder gives you
                full control. Smart alerts and intelligent nudges help reduce response
                time, ensuring timely engagement with every lead.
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
                Create Powerful Automation Flows &amp; Run Your Conversions on Autopilot with Supergrade
              </h2>
              <p className="crm-scale-copy">
                Boost your inquiry-to-enrollment conversion rates with Supergrade&apos;s
                intelligent automation engine. Understand student behavior, track their
                decision-making journey, and engage them at the right moment with
                personalized workflows.
              </p>
              <p className="crm-scale-copy">
                Design powerful marketing automation flows to nurture every student based
                on their stage in the enrollment funnel. With smart nudges and automated
                actions, Supergrade ensures continuous engagement, keeping your process
                running smoothly, even when your team is offline.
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
                Measure, Benchmark &amp; Elevate Team Productivity with Supergrade
              </h2>
              <p className="crm-scale-copy">
                Gain complete visibility with AI-powered dashboards and actionable
                insights. Supergrade empowers you to track team performance, uncover
                bottlenecks, and make smarter decisions in real time, helping your teams
                perform at their best.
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
              <h2 className="crm-reporting-heading">Supergrade&apos;s Unified Student Experience Platform</h2>
              <p className="crm-reporting-copy">
                Deliver a seamless, end-to-end enrollment journey with Supergrade&apos;s
                AI-powered, centralized platform. From application to course purchase,
                students can manage everything effortlessly in one place, driving higher
                engagement, smoother processes, and improved retention at every step.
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
                Explore Supergrade <span>&rarr;</span>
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
              <span className="crm-scale-pill">LEAD CENTRALIZATION PLATFORM</span>
              <h2 className="crm-scale-heading">Unify &amp; Manage All Your Leads with Supergrade</h2>
              <p className="crm-scale-copy">
                Bring all your leads into one powerful, centralized system with
                Supergrade. Capture and manage walk-ins, offline campaigns, and digital
                leads across multiple centers and cities, eliminating duplication and
                ensuring complete visibility of every student&apos;s journey in real time.
                With seamless data flow between centers and HQ, make faster, smarter
                decisions without manual effort.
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
                Explore Supergrade <span>&rarr;</span>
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
              <span className="crm-scale-pill">PERSONALIZED COMMUNICATION</span>
              <h2 className="crm-scale-heading">Engage Every Prospect with Supergrade</h2>
              <p className="crm-scale-copy">
                Deliver seamless, 360° communication with Supergrade&apos;s unified
                engagement platform. Centralize your messaging while enabling
                personalized interactions across channels, ensuring consistent branding
                and meaningful connections at every touchpoint. Empower your teams to
                reach prospects wherever they are and optimize outreach with real-time
                insights.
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
                Explore Supergrade <span>&rarr;</span>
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
              <span className="crm-scale-pill">MODERN ENGAGEMENT TOOLS</span>
              <h2 className="crm-scale-heading">
                Boost Conversions with Supergrade
              </h2>
              <p className="crm-scale-copy">
                Drive higher engagement and accelerate enrollments with Supergrade&apos;s
                powerful suite of modern communication tools. Connect with prospects
                instantly, nurture relationships at scale, and deliver seamless support
                throughout their journey.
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
                Explore Supergrade <span>&rarr;</span>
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
              <span className="crm-scale-pill">SMART SEGMENTATION</span>
              <h2 className="crm-scale-heading">Target Smarter with Supergrade</h2>
              <p className="crm-scale-copy">
                Create powerful, data-driven segments based on course preferences,
                location, academic scores, demographics, and more with Supergrade.
                Leverage these dynamic segments to run highly personalized campaigns,
                optimize counselor allocation, and deliver tailored student experiences
                at every stage of the journey.
              </p>
              <div className="crm-engagement-highlights">
                {segmentationHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Explore Supergrade <span>&rarr;</span>
              </a>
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
              <span className="crm-scale-pill">TARGETED CAMPAIGNS</span>
              <h2 className="crm-scale-heading">Run High-Impact Campaigns with Supergrade</h2>
              <p className="crm-scale-copy">
                Launch hyper-targeted campaigns directly from Supergrade&apos;s intelligent
                platform. Deliver personalized content based on student interests,
                preferred courses, and chosen communication channels, ensuring every
                interaction is relevant and impactful. Maintain consistent brand
                communication while tracking engagement across every touchpoint.
              </p>
              <div className="crm-engagement-highlights">
                {dripCampaignHighlights.map((feature) => (
                  <div key={feature} className="crm-scale-feature">
                    <span className="crm-scale-feature-icon">&#10003;</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="crm-cross-sell-link">
                Explore Supergrade <span>&rarr;</span>
              </a>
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
                Simplify Fee Management with Supergrade&apos;s Integrated Payment Platform
              </h2>
              <p className="crm-scale-copy">
                From automating fee collection and settlements to offering flexible
                payment options, Supergrade ensures a seamless financial experience.
                Improve cash flow, enable upfront payments, and keep parents informed -
                all from one powerful platform.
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
              <h2 className="crm-scale-heading">Offer Flexible EMI Payment Options with Supergrade</h2>
              <p className="crm-scale-copy">
                Remove financial barriers for students and parents by enabling easy
                short-term EMI options. With Supergrade, you can collect the full fee
                upfront through trusted financing partners, ensuring steady cash flow and
                financial stability for your institution.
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
                Know More <span>&rarr;</span>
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
              <h2 className="crm-scale-heading">Create Powerful Custom Reports with Supergrade</h2>
              <p className="crm-scale-copy">
                Supergrade&apos;s advanced Report Builder lets you create fully customized
                reports in just a few clicks. Drag and drop key metrics, define
                multi-level dependencies, apply smart filters, and visualize performance
                across centers and sub-centers effortlessly.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                Build pivot-style reports such as Group-Level Source Performance,
                Center-Wise Locality Analysis, Source-Wise Pipeline tracking, and much
                more - all in one place.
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
              <h2 className="crm-scale-heading">Comparative Benchmarking with Supergrade</h2>
              <p className="crm-scale-copy">
                Evaluate the performance of your centers and sub-centers with
                Supergrade&apos;s real-time benchmarking dashboards. Identify top-performing
                centers, monitor key metrics like total tests conducted, student
                enrollments, and overall revenue across courses - all in one unified
                view.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                Gain actionable insights into which courses are performing best and where
                additional focus is needed to drive growth.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                Analyze trends over time, compare performance data, and make smarter,
                data-driven decisions to optimize strategy and adapt to evolving needs.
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
              <h2 className="crm-scale-heading">Mobile CRM for Your On-Ground Teams with Supergrade</h2>
              <p className="crm-scale-copy">
                Whether your counselors are working remotely, attending events, or
                engaging on campus, Supergrade ensures everything they need to connect
                with prospects is just a tap away.
              </p>
              <p className="crm-scale-copy crm-report-builder-secondary">
                From accessing and updating leads to making calls, adding voice notes,
                scheduling follow-ups, tracking visits, and sending emails, SMS, or
                WhatsApp messages - your team can manage it all seamlessly with the
                Supergrade Mobile App.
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
          <h2>A Quick Guide to Supergrade CRM for Coaching &amp; Training Centers</h2>
          <p>
            Still exploring what Supergrade can do for your institution? Discover how it
            streamlines your operations, provides a complete view of the student
            journey, and helps boost enrollments.
          </p>
          <p>
            Watch our quick and insightful video, where an experienced enrollment expert
            walks you through the powerful features of Supergrade and how it can
            transform your growth strategy. Don&apos;t miss out on this valuable overview!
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
          <p>Get answers to frequently asked questions about Supergrade&apos;s CRM for Coaching &amp; Multi-Center Training Institutes.</p>

          <div className="crm-faq-list">
            {[
              'What is a CRM for coaching?',
              "What are the key features of Supergrade&apos;s Coaching CRM?",
              'What role does an effective CRM play for coaching and training centers?',
              'How does Supergrade automate the enrollment process for the coaching industry?',
              'Can Supergrade Coaching CRM integrate with learning management systems, payment gateways, and marketing tools?',
              'Why do leading coaching & training institutes trust Supergrade?',
              "What makes Supergrade&apos;s Coaching CRM different from generic CRM software?",
              'How can a CRM help coaching/training institutes manage a large number of inquiries?',
              "How to get started with Supergrade&apos;s CRM for coaching and training centers?",
              'How does Supergrade use AI to optimize enrollments across multiple centers?',
              "How does Supergrade&apos;s AI engine assist in cross-selling and upselling opportunities for coaching centers?"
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
            <h2>See Supergrade in Action</h2>
            <p>Discover how you can empower your teams to be more productive with our purpose-built platform and boost your enrollments like never before.</p>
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




