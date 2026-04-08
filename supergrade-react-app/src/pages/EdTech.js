import React from 'react';
import './EdTech.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Home, Users, Settings, Search, Bell, MapPin, MessageCircle, MoreHorizontal, Upload, PlusCircle, Download, FileText, RefreshCcw, Eye, ArrowRightLeft, Menu, Mail, History, MonitorSmartphone, Filter, Activity, Share2, Clock, Phone, Plus, MessageSquare, ChevronRight, User, Megaphone, Briefcase, CreditCard, Globe } from 'lucide-react';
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
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text">Crm For Edtech</span>
          </div>

          <h1 className="hero-heading">
            Supergrade EdTech CRM
          </h1>

          <p className="hero-subheading">
            A unified, AI-powered platform designed to streamline learner acquisition, improve retention, and drive upsell
            opportunities - helping your sales and marketing teams achieve higher productivity and better outcomes.
          </p>

          <div className="hero-feature-list">
            {[
              'Smart Sales Execution & Workflow Automation',
              'Real-Time Sales Tracking & Performance Insights',
              'Advanced Sales Analytics & Reporting',
              'Field Team Enablement & Automation',
              'Intelligent Lead Capture & Centralized Management',
              'AI-Driven Marketing Automation',
              'Secure & Scalable Data Management',
              'Seamless Fee Management & Payment Workflows'
            ].map((item) => (
              <div className="hero-feature-item" key={item}>
                <span className="hero-feature-check">&#9711;</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="crm-hero-form-container">
          <div className="crm-hero-form-card">
            <h2>See our EdTech CRM in Action</h2>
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
                <input
                  type="tel"
                  placeholder="Enter Mobile Number *"
                  required
                  maxLength={10}
                  minLength={10}
                  pattern="[0-9]{10}"
                  inputMode="numeric"
                  onInput={(e) => {
                    e.target.value = e.target.value.replace(/\\D/g, '').slice(0, 10);
                  }}
                />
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

      {/* Features Section */}
      <section className="crm-features-section">
        <div className="crm-features-header">
          <h2>AI-Powered EdTech CRM for Fast-Growing, Tech-First Learning Platforms</h2>
          <p>Supergrade simplifies the entire student enrollment journey by removing the complexities of traditional B2B sales processes like contact mapping, quota management, and deal tracking. Designed specifically for modern EdTech businesses, it empowers your sales and marketing teams to work smarter and faster.</p>
          <p>From capturing and managing leads to automating critical workflows, accelerating conversions, enabling seamless fee payments, and analyzing campaign performance, Supergrade brings everything together in one unified, intelligent platform.</p>
          <p>Built for scalability, efficiency, and control, it helps institutions drive growth while delivering a smooth and engaging student experience.</p>
          <div className="crm-edtech-cards-grid">
            <article className="crm-edtech-card">
              <div className="crm-edtech-card-top">
                <div className="crm-edtech-card-title">
                  <Briefcase size={36} strokeWidth={2.2} />
                  <h3>Accelerate Growth with Supergrade Sales Engine</h3>
                </div>
                <p>Boost your sales efficiency, uncover high-potential course opportunities, and convert more learners with a smarter, AI-powered approach.</p>
              </div>
              <div className="crm-edtech-card-bottom">
                <h4>Key features</h4>
                <ul>
                  <li>Intelligent Sales Execution &amp; Automation</li>
                  <li>Real-Time Sales Tracking &amp; Performance Insights</li>
                  <li>Customizable Sales Process Builder</li>
                  <li>Advanced Sales Reporting &amp; Analytics</li>
                  <li>Field Team Productivity &amp; Automation</li>
                </ul>
              </div>
            </article>

            <article className="crm-edtech-card">
              <div className="crm-edtech-card-top">
                <div className="crm-edtech-card-title">
                  <Megaphone size={36} strokeWidth={2.2} />
                  <h3>Power Your Growth with Supergrade Marketing Suite</h3>
                </div>
                <p>Reach the right learners, deliver hyper-personalized experiences using intelligent insights, and optimize your enrollment marketing for maximum ROI.</p>
              </div>
              <div className="crm-edtech-card-bottom">
                <h4>Key Features</h4>
                <ul>
                  <li>Smart Lead Capture &amp; Centralized Management</li>
                  <li>AI-Driven Marketing Automation</li>
                  <li>Intelligent Workflow Automation</li>
                  <li>Advanced Campaign Management &amp; Optimization</li>
                  <li>Secure &amp; Scalable Data Management</li>
                </ul>
              </div>
            </article>

            <article className="crm-edtech-card">
              <div className="crm-edtech-card-top">
                <div className="crm-edtech-card-title">
                  <CreditCard size={36} strokeWidth={2.2} />
                  <h3>Simplify Payments with Supergrade Fee Management</h3>
                </div>
                <p>Make fee collection faster and more seamless while running flexible discount and scholarship campaigns. Generate payment links instantly and track the effectiveness of your sales campaigns with ease.</p>
              </div>
              <div className="crm-edtech-card-bottom">
                <h4>Key Features</h4>
                <ul>
                  <li>Smart Fee Management &amp; Workflow Automation</li>
                  <li>Instant Payment Link Generation</li>
                  <li>Multi-Account Payment Settlement</li>
                  <li>Automated Reconciliation &amp; Financial Reporting</li>
                </ul>
              </div>
            </article>
          </div>
          <div className="crm-edtech-workflow-preview">
            <h3>Take Control. Focus on What Matters Most</h3>
            <p>Supergrade empowers your teams with intelligent tools to streamline operations and drive what truly matters - growth and enrollments.</p>
            <p>Here&apos;s a glimpse of how Supergrade&apos;s powerful, AI-driven capabilities help you accelerate performance, boost productivity, and run high-velocity enrollment processes with ease.</p>
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Marketing-Team-Assests_0010_Get-the-word-out-about-your-programs-and-courses-1-1.png"
              alt="EdTech CRM workflow preview"
              className="crm-edtech-workflow-image"
              loading="lazy"
            />
          </div>
          <div className="crm-trust-section">
            <h3>Trusted &amp; <span className="crm-trust-heart">❤️</span> by Leading Educational Organizations</h3>
            <p>Supergrade is trusted by institutions across the education spectrum, empowering them to scale faster, streamline operations, and deliver exceptional learner experiences.</p>
            <div className="crm-trust-logos-grid">
              {[
                'coursera',
                'SRM',
                'Adda247',
                'MIT-WPU',
                'GMAC NMAT',
                'VMC',
                'XLRI',
                'Physics Wallah',
                'APU',
                'BITS Pilani Digital',
                'Orchids',
                'Dibber',
                'IIM Bodh Gaya',
                'AUE',
                'KIIT',
                'Ashoka University',
                'LPU',
                'SPJIMR',
                'MDI Gurgaon',
                'IMI',
                'Shiv Nadar University',
                'SLIIT',
                'Plaksha',
                'Woxsen University'
              ].map((logo) => (
                <div className="crm-trust-logo-item" key={logo}>
                  <span>{logo}</span>
                </div>
              ))}
            </div>
          </div>
          <section className="crm-lead-central-section">
            <div className="crm-lead-central-copy">
              <span className="crm-lead-central-eyebrow">Smart Lead Centralization &amp; Management</span>
              <h3>Capture every learner interaction - from app installs and APIs to online inquiries - all in one place.</h3>
              <p>
                Supergrade ensures zero lead leakage, removes duplicates, and gives you clear visibility into your pipeline with
                actionable insights to drive better conversions.
              </p>
              <div className="crm-lead-central-features">
                {[
                  'Real-Time Source Tracking & Insights',
                  'Intelligent Lead Distribution',
                  'Automated Lead Verification',
                  'Ad & Remarketing Integrations',
                  'Custom Fields, Tags & Segmentation',
                  'AI-Powered Sales Signals (Lead Score & Quality)'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <a href="/" className="know-more-link">Know more &rarr;</a>
            </div>

            <div className="crm-lead-central-visual" aria-hidden="true">
              <div className="crm-lead-source-icons">
                <div><span>Social</span><MessageCircle size={28} /></div>
                <div><span>Online</span><Globe size={28} /></div>
                <div><span>Offline</span><User size={28} /></div>
                <div><span>Walk-Ins</span><MapPin size={28} /></div>
                <div><span>Calls</span><Phone size={28} /></div>
                <div><span>Chat</span><MessageSquare size={28} /></div>
                <div><span>API</span><Settings size={28} /></div>
              </div>

              <div className="crm-lead-bars">
                <span className="crm-lead-bar coral long"></span>
                <span className="crm-lead-bar teal medium"></span>
                <span className="crm-lead-bar coral medium"></span>
                <span className="crm-lead-bar teal short"></span>
                <span className="crm-lead-bar coral short"></span>
              </div>

              <div className="crm-lead-card-stack">
                <div className="crm-lead-card shadow-3"></div>
                <div className="crm-lead-card shadow-2"></div>
                <div className="crm-lead-card shadow-1"></div>
                <div className="crm-lead-card main-card">
                  <div className="crm-lead-card-header">
                    <div className="crm-lead-avatar"></div>
                    <div className="crm-lead-card-title-group">
                      <strong>Candidate</strong>
                      <span>Call Back - Follow Up</span>
                    </div>
                  </div>
                  <div className="crm-lead-card-body">
                    <span>Email: ******@example.com</span>
                    <span>Mobile: +91 ********23</span>
                    <span>Added On: 29 Apr 2021</span>
                    <span>Last Active: 29 Apr 2021</span>
                  </div>
                  <div className="crm-lead-card-footer">
                    <span>Lead Details</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="crm-sales-efficiency-section">
            <div className="crm-sales-efficiency-copy">
              <span className="crm-lead-central-eyebrow">Sales Management &amp; Process Builder</span>
              <h3>Drive higher sales efficiency with intelligent lead allocation and streamlined processes.</h3>
              <p>
                Supergrade helps you assign leads to the right sales reps based on course, location, availability,
                language, and performance - while prioritizing high-intent learners and guiding them smoothly through the
                enrollment journey.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Smart Views & Pipeline Visibility',
                  'Intelligent Lead Distribution',
                  'Opportunity & Deal Management',
                  'Team & User Management',
                  'Real-Time Sales Tracking',
                  '360° Omnichannel Communication Suite'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="crm-sales-efficiency-visual" aria-hidden="true">
              <div className="crm-sales-student-row">
                <div className="crm-sales-student-label">Student</div>
                <div className="crm-sales-student-avatar"></div>
                <div className="crm-sales-status-card pending">
                  <span>App Installed and</span>
                  <strong>not Registered</strong>
                </div>
              </div>

              <div className="crm-sales-middle-row">
                <div className="crm-sales-status-card registered">
                  <span>App Installed and</span>
                  <strong>Registered</strong>
                </div>
                <div className="crm-sales-team-card">
                  <div className="crm-sales-team-members">
                    <span>Sales Rep 1</span>
                    <span>Sales Rep 2</span>
                    <span>Sales Rep 3</span>
                  </div>
                  <strong>L1 Team</strong>
                </div>
              </div>

              <div className="crm-sales-assign-chip">Assign to Course nurturing team</div>

              <div className="crm-sales-bottom-row">
                <div className="crm-sales-team-card secondary">
                  <div className="crm-sales-team-members">
                    <span>Sales Rep 1</span>
                    <span>Sales Rep 2</span>
                    <span>Sales Rep 3</span>
                  </div>
                  <strong>L2 Team</strong>
                </div>
                <div className="crm-sales-channel-icons">
                  <span><Phone size={18} /></span>
                  <span><MessageSquare size={18} /></span>
                  <span><MessageCircle size={18} /></span>
                  <span><Mail size={18} /></span>
                </div>
              </div>
            </div>
          </section>
          <section className="crm-modern-engagement-section">
            <div className="crm-modern-engagement-copy">
              <h3>Boost Conversions with Supergrade Engagement Suite</h3>
              <p>
                Connect, engage, and convert more learners with Supergrade&apos;s powerful, AI-driven engagement tools designed
                to enhance student interactions and accelerate enrollment growth.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Engage learners instantly with WhatsApp & Live Chat',
                  'Receive real-time alerts on high-intent student actions',
                  'Scale communication with automated voice campaigns',
                  'Deliver 24/7 support with AI-powered assistance'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-modern-engagement-visual" aria-hidden="true">
              <div className="crm-template-board">
                <div className="crm-template-topbar">
                  <span>Manage Communication Template</span>
                  <div className="crm-template-actions">
                    <span>Search by</span>
                    <span>Filter</span>
                    <span>Create lead Template</span>
                  </div>
                </div>
                <div className="crm-template-table">
                  <div><span>Lead Creation</span><span>Voice Broadcast</span><span>Raw Data</span></div>
                  <div><span>Payment Reminder</span><span>Voice Broadcast</span><span>Leads</span></div>
                  <div><span>Webinar Announcement</span><span>Voice Broadcast</span><span>Raw Data</span></div>
                  <div><span>Course Details</span><span>Email</span><span>Leads</span></div>
                </div>
              </div>

              <div className="crm-template-menu">
                <span>Email</span>
                <span>SMS</span>
                <span>WhatsApp</span>
                <span>WhatsApp Business</span>
                <span>Notification</span>
                <span className="active">Voice Broadcast</span>
              </div>
            </div>
          </section>
          <section className="crm-user-management-section">
            <div className="crm-user-management-copy">
              <span className="crm-lead-central-eyebrow">Advanced User Management &amp; Access Control</span>
              <h3>Take full control of your teams with Supergrade&apos;s secure and flexible user management system.</h3>
              <p>
                Define roles, build team hierarchies, and manage access based on geographies, courses, or custom logic -
                all while ensuring data security and seamless collaboration.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Role-Based Access Control',
                  'Teams & Hierarchy Management',
                  'User Activity Tracking & Audit Logs',
                  'Data Masking for Enhanced Security',
                  'Restricted IP Access',
                  'Custom Permission Templates'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-user-management-visual" aria-hidden="true">
              <div className="crm-user-card user-one">
                <div className="crm-user-avatar coral"></div>
                <div className="crm-user-card-content">
                  <strong>USER 1</strong>
                  <div className="crm-user-permissions">
                    <span>â˜‘ View</span>
                    <span>â˜‘ Edit</span>
                    <span>â˜‘ Modify</span>
                    <span>â˜‘ Mask</span>
                  </div>
                </div>
              </div>

              <div className="crm-user-card user-two">
                <div className="crm-user-avatar pink"></div>
                <div className="crm-user-card-content">
                  <strong>USER 2</strong>
                  <div className="crm-user-permissions">
                    <span>â˜‘ View</span>
                    <span>â˜ Edit</span>
                    <span>â˜ Modify</span>
                    <span>â˜ Mask</span>
                  </div>
                </div>
              </div>

              <div className="crm-user-illustration">
                <div className="crm-user-figure-head"></div>
                <div className="crm-user-figure-body"></div>
                <div className="crm-user-laptop"></div>
              </div>
            </div>
          </section>
          <section className="crm-sales-automation-section">
            <div className="crm-sales-automation-copy">
              <span className="crm-lead-central-eyebrow">Smart Sales Automation</span>
              <h3>Empower your sales teams to focus on what truly matters - converting leads into enrollments.</h3>
              <p>
                Supergrade automates repetitive tasks, reduces manual effort, and ensures your team spends more time
                engaging with high-potential learners.
              </p>
              <p>
                From automatically capturing notes and scheduling follow-ups to triggering personalized communication based
                on learner behavior, Supergrade streamlines every step of the sales journey for maximum efficiency and
                productivity.
              </p>
            </div>

            <div className="crm-sales-automation-visual" aria-hidden="true">
              {[
                {
                  name: 'Rahul Sharma',
                  score: '211',
                  stage: 'INTERESTED',
                  course: 'PHYSICS',
                  tone: 'peach'
                },
                {
                  name: 'Priya gupta',
                  score: '180',
                  stage: 'INTERESTED',
                  course: 'MATHS',
                  tone: 'blue'
                },
                {
                  name: 'Rahul Sharma',
                  score: '37',
                  stage: 'DROPPED',
                  course: 'CHEMISTRY',
                  tone: 'peach'
                }
              ].map((card, index) => (
                <article className={`crm-sales-automation-card ${card.tone}`} key={`${card.name}-${index}`}>
                  <div className="crm-sales-automation-avatar"></div>
                  <div className="crm-sales-automation-card-body">
                    <strong>{card.name}</strong>
                    <span>Score: {card.score} | Stage: {card.stage} | Course: {card.course}</span>
                    <small>Last Contacted on: July 11, 2022 11:30:00 AM</small>
                    <div className="crm-sales-automation-icons">
                      <span><Phone size={15} /></span>
                      <span><MessageSquare size={15} /></span>
                      <span><MessageCircle size={15} /></span>
                      <span><Mail size={15} /></span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="crm-field-force-section">
            <div className="crm-field-force-copy">
              <span className="crm-lead-central-eyebrow">Field Force Automation &amp; Mobility</span>
              <h3>Empower your on-ground sales teams with the tools they need to stay productive, connected, and efficient - anytime, anywhere.</h3>
              <p>
                Supergrade enables your reps to manage leads, plan visits, and engage learners seamlessly while on the
                move.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Mobile Sales Dashboard & Insights',
                  'In-App Calling & Communication',
                  'Geo-Tracking & Smart Route Planning',
                  'Automated Check-ins & Check-outs',
                  'Field Force Tracking via Mobile App',
                  'Smart Caller ID for Learner Context'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-field-force-visual" aria-hidden="true">
              <div className="crm-field-force-dashboard">
                <div className="crm-field-force-topbar">
                  <span>meritto</span>
                  <span>Search</span>
                </div>
                <div className="crm-field-force-panels">
                  <div className="crm-field-force-card large">
                    <strong>22 July, 2022</strong>
                    <span>Agent Report &gt;&gt; Location History</span>
                    <span>Accuracy: 86%</span>
                  </div>
                  <div className="crm-field-force-card small">
                    <strong>Agent Report &gt;&gt; Meetings Report</strong>
                    <span>Day 10 | Scheduled 6</span>
                    <span>Attended 4 | Cancelled 0</span>
                  </div>
                  <div className="crm-field-force-card small">
                    <strong>Agent Report &gt;&gt; Meetings Report</strong>
                    <span>North / South / East / West</span>
                  </div>
                </div>
              </div>

              <div className="crm-field-force-phone">
                <div className="crm-field-force-map">
                  {[1, 2, 3, 4, 5, 6].map((stop) => (
                    <span className={`crm-map-stop stop-${stop}`} key={stop}>{stop}</span>
                  ))}
                  <button type="button" className="crm-map-checkout">Check Out</button>
                </div>
              </div>
            </div>
          </section>
          <section className="crm-marketing-communication-section">
            <div className="crm-marketing-communication-copy">
              <span className="crm-lead-central-eyebrow">Marketing Communication &amp; Automation</span>
              <h3>Amplify your reach and engage learners with precision using Supergrade&apos;s intelligent marketing communication tools.</h3>
              <p>
                Automate outreach across Email, SMS, and WhatsApp, and deliver personalized experiences based on learner
                behavior and preferences.
              </p>

              <div className="crm-lead-central-features">
                {[
                  '360° Omnichannel Communication Suite',
                  'WhatsApp Business Integration',
                  'Advanced Remarketing Integrations',
                  'AI-Powered Education Chatbot',
                  'Drip Campaign Automation & Workflow Builder',
                  'Campaign Performance Tracking & Analytics'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-marketing-communication-visual" aria-hidden="true">
              <div className="crm-communication-center">
                <div className="crm-communication-student"></div>
                <span>Student</span>
              </div>

              <div className="crm-communication-ring"></div>

              {[
                { label: 'WhatsApp', className: 'top', tone: 'green' },
                { label: 'Email', className: 'upper-right', tone: 'teal' },
                { label: 'SMS', className: 'right', tone: 'coral' },
                { label: 'Push Notification', className: 'lower-right', tone: 'green' },
                { label: 'Cloud Telephony', className: 'bottom', tone: 'teal' },
                { label: 'Facebook Remarketing', className: 'lower-left', tone: 'coral' },
                { label: 'Google Remarketing', className: 'left', tone: 'teal' },
                { label: 'Instagram Remarketing', className: 'upper-left', tone: 'coral' }
              ].map((channel) => (
                <div className={`crm-communication-node ${channel.className}`} key={channel.label}>
                  <span className={`crm-communication-icon ${channel.tone}`}></span>
                  <span className="crm-communication-label">{channel.label}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="crm-sales-reporting-section">
            <div className="crm-sales-reporting-copy">
              <span className="crm-lead-central-eyebrow">Sales Reporting &amp; Performance Insights</span>
              <h3>Measure, analyze, and elevate your sales team&apos;s performance with complete visibility.</h3>
              <p>
                Supergrade provides real-time insights to identify top performers, uncover bottlenecks, and optimize your
                sales strategies for better conversions and growth.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Real-Time Performance Monitoring',
                  'Missed Opportunity & Drop-off Analysis',
                  'Sales Rep Performance Insights',
                  'Team-Wise Reporting & Benchmarking',
                  'Call Activity & Communication Reports',
                  'Lead Engagement & Conversion Analytics'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-sales-reporting-visual" aria-hidden="true">
              <div className="crm-report-shell">
                <div className="crm-report-topbar">
                  <span>meritto</span>
                  <span>Search</span>
                  <span>â€¢â€¢â€¢</span>
                </div>
                <div className="crm-report-sidebar">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="crm-report-main">
                  <h4>Productivity Report</h4>
                  <div className="crm-report-tabs">
                    <span>Quick Views:</span>
                    <span>Lead Summary</span>
                    <span className="active">Opportunity Missed</span>
                    <span>Effort Analysis</span>
                    <span>Telephony Status</span>
                  </div>
                  <div className="crm-report-table">
                    <div className="crm-report-row header">
                      <span>Sales</span>
                      <span>Leads Assigned</span>
                      <span>Not Engaged</span>
                      <span>TAT Not Achieved</span>
                      <span>Untouched Stage</span>
                      <span>Inbound Missed</span>
                    </div>
                    {[
                      ['Sales Lead 1', '1100', '210', '318', '100', '35'],
                      ['Sales Rep 1', '100', '35', '18', '10', '5'],
                      ['Sales Rep 2', '700', '140', '200', '50', '20'],
                      ['Sales Rep 3', '300', '35', '100', '40', '10'],
                      ['Sales Lead 2', '2750', '580', '850', '300', '118'],
                      ['Sales Rep 4', '1150', '250', '700', '200', '45']
                    ].map((row) => (
                      <div className="crm-report-row" key={row[0]}>
                        {row.map((cell) => (
                          <span key={cell}>{cell}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="crm-sales-notifications-section">
            <div className="crm-sales-notifications-copy">
              <span className="crm-lead-central-eyebrow">Smart Sales Notifications &amp; Growth Signals</span>
              <h3>Empower your sales teams to maximize cross-sell and upsell opportunities with intelligent, real-time notifications.</h3>
              <p>
                Supergrade uses AI-driven insights to identify the right moments to engage learners, helping you convert
                more opportunities and increase lifetime value.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Smart Nudges & Actionable Alerts',
                  'Real-Time Lead Allocation',
                  'AI-Powered Cross-Sell & Upsell Signals',
                  'Increased Customer Lifetime Value (CLTV)',
                  'Ideal Learner Profile Identification'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-sales-notifications-visual" aria-hidden="true">
              <div className="crm-notify-student-card">
                <div className="crm-notify-mini-card">
                  <span>Name: Kamal Singh</span>
                  <span>Course: GMAT PREP</span>
                  <span>Status: COMPLETED</span>
                  <span className="crm-notify-stars">****</span>
                </div>
                <div className="crm-notify-student-avatar"></div>
                <span className="crm-notify-student-label">Student 2</span>
              </div>

              <div className="crm-notify-flow">
                <div className="crm-notify-step green">GMAT Prep I Completed</div>
                <div className="crm-notify-step coral">Grade: B</div>
                <div className="crm-notify-step amber highlight">Cross-Sell Opportunity</div>
                <div className="crm-notify-step teal">Refresher Course Offer Activated</div>
                <div className="crm-notify-step coral wide">Discount Coupon Created</div>
                <div className="crm-notify-step teal wide">Allocate to Sales Rep</div>
              </div>
            </div>
          </section>
          <section className="crm-payment-management-section">
            <div className="crm-payment-management-copy">
              <span className="crm-lead-central-eyebrow">Payment Management</span>
              <h3>Simplify fee management with an in-built payment platform</h3>
              <p>
                Whether it&apos;s automating fee collection and settlements, offering multiple payment options,
                collecting fees upfront, optimizing cash flow, or parent communication, it covers everything.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Collect fees through multiple payment modes',
                  'Auto-debit fees on due dates',
                  'Access a comprehensive financial dashboard',
                  'Simplify reconciliation and settlements'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know more &rarr;</a>
            </div>

            <div className="crm-payment-management-visual" aria-hidden="true">
              <div className="crm-payment-shell">
                <div className="crm-payment-topbar">
                  <span>collexo</span>
                  <span>Search</span>
                  <span>â—”</span>
                </div>
                <div className="crm-payment-body">
                  <aside className="crm-payment-sidebar">
                    <span>Dashboard</span>
                    <span>Payment Summary</span>
                    <span>Manage Account</span>
                    <span>Transactions</span>
                    <span>Fee Setup</span>
                  </aside>
                  <div className="crm-payment-main">
                    <div className="crm-payment-metrics">
                      <div><strong>â‚¹1,42,20,025.50</strong><span>Total Amount to be Collected</span></div>
                      <div><strong>â‚¹17,82,650</strong><span>Received Amount</span></div>
                      <div><strong>â‚¹1,26,13,412.30</strong><span>Amt to be Received</span></div>
                      <div><strong>â‚¹2,74,909.80</strong><span>Received Late Fee</span></div>
                    </div>
                    <div className="crm-payment-panels">
                      <div className="crm-payment-panel large"></div>
                      <div className="crm-payment-panel circle"></div>
                      <div className="crm-payment-panel line"></div>
                      <div className="crm-payment-panel grid"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="crm-emi-section">
            <div className="crm-emi-copy">
              <h3>Flexible EMI Payment Solutions</h3>
              <p>
                Make education more accessible by offering flexible EMI options that reduce financial barriers for
                learners and parents. Supergrade enables you to collect the full fee upfront through trusted financing
                partners while ensuring a smooth and stress-free payment experience.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Upfront Fee Collection via Financing Partners',
                  'Increase Enrollments & Improve Retention'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-emi-visual" aria-hidden="true">
              <div className="crm-emi-shell">
                <div className="crm-emi-topbar">
                  <span>ABC Institute</span>
                  <span>Search</span>
                  <span>Please pay within 11:36 minutes</span>
                </div>

                <div className="crm-emi-content">
                  <div className="crm-emi-main">
                    <div className="crm-emi-card personal">
                      <strong>Personal Details</strong>
                      <div className="crm-emi-details-grid">
                        <span>Name<br />Pritam</span>
                        <span>Phone<br />+91 903462XXXX</span>
                        <span>Application No<br />APPLXXXX</span>
                      </div>
                    </div>

                    <div className="crm-emi-card payment-options">
                      <strong>Payment Options</strong>
                      <div className="crm-emi-mode-row">
                        <span className="active">Pay Now</span>
                        <span>Monthly EMI</span>
                      </div>
                      <div className="crm-emi-amount">â‚¹1,00,000.00</div>
                      <div className="crm-emi-plan-grid">
                        <div>6 Monthly EMI<br /><strong>â‚¹18,888.33/month</strong></div>
                        <div>12 Monthly EMI<br /><strong>â‚¹9,444.16/month</strong></div>
                        <div>18 Monthly EMI<br /><strong>â‚¹6,296.11/month</strong></div>
                        <div>24 Monthly EMI<br /><strong>â‚¹4,722.08/month</strong></div>
                      </div>
                    </div>
                  </div>

                  <aside className="crm-emi-summary">
                    <strong>Order Summary</strong>
                    <span>Total Fee Amount <b>â‚¹1,00,000.00</b></span>
                    <span>Due Amount <b>â‚¹1,00,000.00</b></span>
                    <span className="crm-emi-net">Net Payable Amount <b>â‚¹1,00,000.00</b></span>
                  </aside>
                </div>
              </div>
            </div>
          </section>
          <section className="crm-campaign-roi-section">
            <div className="crm-campaign-roi-copy">
              <span className="crm-lead-central-eyebrow">Advanced Campaign Management</span>
              <h3>Maximize your marketing ROI with Supergrade&apos;s powerful campaign management tools.</h3>
              <p>
                Track, measure, and optimize every enrollment campaign in real time while gaining deep insights into
                conversions, channels, and performance.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Real-Time Campaign Dashboard',
                  'Comparative Performance Benchmarking',
                  'Lead Quality & Verification Insights',
                  'Channel & Source Classification',
                  'Multi-Touch Impact Analysis',
                  'Source-Wise Performance Reporting'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">&#9711;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know More &rarr;</a>
            </div>

            <div className="crm-campaign-roi-visual" aria-hidden="true">
              <div className="crm-campaign-shell back">
                <div className="crm-campaign-topbar">
                  <span>meritto</span>
                  <span>Search</span>
                  <span>â€¢â€¢â€¢</span>
                </div>
                <div className="crm-campaign-body">
                  <h4>Campaign Manager</h4>
                  <div className="crm-campaign-mini-table">
                    <div><span>Traffic Channel</span><span>Lead</span><span>Paid Applications</span><span>Enrollments</span></div>
                    <div><span>Direct</span><span>34161</span><span>1500</span><span>27%</span></div>
                    <div><span>Paid Ads</span><span>...</span><span>...</span><span>...</span></div>
                  </div>
                </div>
              </div>

              <div className="crm-campaign-shell front">
                <div className="crm-campaign-chart-head">
                  <h4>Leads vs Paid Applications</h4>
                  <span>âŒ“ âŒ• â¤“</span>
                </div>
                <div className="crm-campaign-bars">
                  {[
                    ['Website', 0.78, 0.52],
                    ['Calls', 0.62, 0.28],
                    ['Social', 0.2, 0.1],
                    ['Paid Ads', 0.82, 0.44],
                    ['Offline', 0.36, 0.18]
                  ].map(([label, leads, paid]) => (
                    <div className="crm-campaign-bar-group" key={label}>
                      <div className="crm-campaign-bar coral" style={{ height: `${Number(leads) * 150}px` }}></div>
                      <div className="crm-campaign-bar teal" style={{ height: `${Number(paid) * 150}px` }}></div>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Advanced Lead Allocation Dashboard Section */}
      {/* (Advanced Lead Allocation section removed per request) */}

      {/* Calendar Dashboard Section */}
      {/* (Calendar dashboard section removed per request) */}

      {/* (Telephony + Equip Sales sections removed per request) */}

      {/* enrollment Teams Section */}
      {/* (On-ground sales reps sections removed per request) */}
      {/* upsell-courses Section */}
      {/* Sales Platform Video Section */}
      <section className="crm-sales-video-section">
        <div className="crm-sales-video-container">
          <h2>Everything You Need to Know About Supergrade CRM</h2>
          <p>
            Still wondering how Supergrade&apos;s all-in-one platform for learner acquisition, retention, and upselling can
            elevate your enrollment process? Don&apos;t worry - we&apos;ve made it simple for you!
          </p>
          <p>
            Explore our quick overview featuring insights from our experts and discover how Supergrade helps you
            streamline operations, boost conversions, and deliver seamless learner experiences.
          </p>

          <div className="crm-sales-video-frame">
            <iframe
              src="https://www.youtube.com/embed/i-qzZhPs66k?si=wi1qbIa_65Gnv4Vd&rel=0"
              title="Enrollment marketing platform video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Partner Reviews Section */}
      <section className="crm-partner-reviews-section">
        <div className="crm-partner-reviews-container">
          <h2>Our Partners Speak for Us</h2>
          <p>
            The best way to understand Supergrade is through the voices of those who use it every day. Our partners
            share real experiences and insights, reflecting the impact Supergrade creates across their enrollment
            journey.
          </p>

          <div className="crm-partner-reviews-grid">
            {[
              { name: 'G2', rating: '5/5', alt: 'G2 logo', stars: 5, image: 'https://www.meritto.com/wp-content/uploads/2023/01/review1.png' },
              { name: 'Capterra', rating: '4.5/5', alt: 'Capterra logo', stars: 4.5, image: 'https://cdn.worldvectorlogo.com/logos/capterra-1.svg' },
              { name: 'Software Advice', rating: '4.5/5', alt: 'Software Advice logo', stars: 4.5, image: 'https://www.meritto.com/wp-content/uploads/2023/01/review3.png' },
              { name: 'GetApp', rating: '4.5/5', alt: 'GetApp logo', stars: 4.5, image: 'https://www.meritto.com/wp-content/uploads/2023/01/review4.png' }
            ].map((review) => (
              <div className="crm-partner-review-card" key={review.name}>
                <div className="crm-partner-logo">
                  <img src={review.image} alt={review.alt} className="crm-partner-logo-img" loading="lazy" />
                </div>
                <div className="crm-partner-rating-value">{review.rating}</div>
                <div className="crm-partner-stars" aria-label={`${review.rating} rating`}>
                  <span className="partner-star full">&#9733;</span>
                  <span className="partner-star full">&#9733;</span>
                  <span className="partner-star full">&#9733;</span>
                  <span className="partner-star full">&#9733;</span>
                  <span className={`partner-star ${review.stars === 5 ? 'full' : 'half'}`}>&#9733;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="crm-faq-section">
        <div className="crm-faq-container">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to commonly asked questions about Supergrade&apos;s AI-powered EdTech CRM.</p>

          <div className="crm-faq-list">
            {[
              'What is an EdTech CRM?',
              'What are the key features of Supergrade CRM?',
              'Why is Supergrade the right CRM for EdTech businesses?',
              'How does Supergrade streamline learner acquisition?',
              'Why do leading institutions trust Supergrade?',
              'How does AI automate repetitive sales tasks in Supergrade?',
              'What makes Supergrade a purpose-built EdTech CRM?',
              'What is a Sales Platform?',
              'What is a Marketing Platform?',
              'How is an EdTech CRM different from a traditional Sales CRM?',
              'What sets Supergrade apart from generic CRM solutions?'
            ].map((question) => (
              <button key={question} type="button" className="crm-faq-item">
                <span className="crm-faq-item-left">
                  <span className="crm-faq-check">✔</span>
                  <span className="crm-faq-question">{question}</span>
                </span>
                <Plus className="crm-faq-plus-icon" size={24} strokeWidth={2.5} aria-hidden="true" />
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
            <h2>See Supergrade in action</h2>
            <p>
              Discover how you can empower your teams to be more productive with our purpose-built solutions and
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

      <Footer />
    </div>
  );
};

export default Team;
// Webpack trigger








