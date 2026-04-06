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
            EdTech CRM
          </h1>

          <p className="hero-subheading">
            One unified platform for learner acquisition, retention, and upsell. Purpose-built to make your sales and
            marketing teams more productive.
          </p>

          <div className="hero-feature-list">
            {[
              'Sales Execution & Automation',
              'Sales Tracking & Performance',
              'Sales Reporting',
              'Field Force Automation',
              'Lead Capture & Centralization',
              'Marketing Automation',
              'Raw Data Management',
              'Extensive Fee Workflows'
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
          <h2>EdTech CRM for tech-first, fast-growing learning businesses</h2>
          <p>Relieve your sales and marketing teams from the daunting task of molding the student enrollment journey to conform to traditional B2B sales procedures, such as contact mapping, quota definitions, or deal management. Meritto&apos;s EdTech CRM brings everything you need to the table, from consolidating leads to automating key tasks, accelerating sales processes, enabling fee payments, and assessing campaign performance - all on a single, purpose-built, and integrated platform.</p>
          <div className="crm-edtech-cards-grid">
            <article className="crm-edtech-card">
              <div className="crm-edtech-card-top">
                <div className="crm-edtech-card-title">
                  <Briefcase size={36} strokeWidth={2.2} />
                  <h3>Move fast with your sales processes</h3>
                </div>
                <p>Elevate sales efficiency, identify course sales opportunities, and convert more learners</p>
              </div>
              <div className="crm-edtech-card-bottom">
                <h4>Key features</h4>
                <ul>
                  <li>Sales Execution &amp; Automation</li>
                  <li>Sales Tracking &amp; Performance</li>
                  <li>Sales Process Designer</li>
                  <li>Sales Reporting</li>
                  <li>Field Force Automation</li>
                </ul>
              </div>
            </article>

            <article className="crm-edtech-card">
              <div className="crm-edtech-card-top">
                <div className="crm-edtech-card-title">
                  <Megaphone size={36} strokeWidth={2.2} />
                  <h3>Get the word out with your marketing</h3>
                </div>
                <p>Attract right learners, hyper-personalize engagements based on insights, and optimize enrollment marketing spends</p>
              </div>
              <div className="crm-edtech-card-bottom">
                <h4>Key features</h4>
                <ul>
                  <li>Lead Capture &amp; Centralization</li>
                  <li>Marketing Automation</li>
                  <li>Workflow Automation</li>
                  <li>Advanced Campaign Management</li>
                  <li>Raw Data Management</li>
                </ul>
              </div>
            </article>

            <article className="crm-edtech-card">
              <div className="crm-edtech-card-top">
                <div className="crm-edtech-card-title">
                  <CreditCard size={36} strokeWidth={2.2} />
                  <h3>Make fee payments faster and easier</h3>
                </div>
                <p>Run discount and scholarship campaigns, generate payment links, and track sales campaign effectiveness</p>
              </div>
              <div className="crm-edtech-card-bottom">
                <h4>Key features</h4>
                <ul>
                  <li>Extensive Fee Workflows</li>
                  <li>Payment Link Generation</li>
                  <li>Payment Settlement in Multiple Accounts</li>
                  <li>Reconciliation &amp; Settlement Reports</li>
                </ul>
              </div>
            </article>
          </div>
          <div className="crm-edtech-workflow-preview">
            <h3>We empower you to take control and do what matters the most</h3>
            <p>Here&apos;s a sneak peek of how Meritto extensive capabilities can super-charge your teams to run high-velocity enrollments.</p>
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Marketing-Team-Assests_0010_Get-the-word-out-about-your-programs-and-courses-1-1.png"
              alt="EdTech CRM workflow preview"
              className="crm-edtech-workflow-image"
              loading="lazy"
            />
          </div>
          <div className="crm-trust-section">
            <h3>Trusted &amp; <span className="crm-trust-heart">â¤</span> by educational organizations across spectrums</h3>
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
              <span className="crm-lead-central-eyebrow">Lead Centralization &amp; Management</span>
              <h3>App installs, API or an online inquiry, capture them all</h3>
              <p>
                Centralize learner inquiries from various channels all while ensuring zero lead leakage and eliminating
                duplicate leads. Monitor the lead source performances and get actionable insights into the leads in the
                pipeline.
              </p>
              <div className="crm-lead-central-features">
                {[
                  'Real-Time Source Tracking',
                  'Dynamic Distribution',
                  'Lead Verification',
                  'Lead Ad & Remarketing Connectors',
                  'Custom Fields & Tags',
                  'Sales Signals (Lead Score and Strength)'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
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
              <span className="crm-lead-central-eyebrow">Sales Management &amp; Process Designer</span>
              <h3>Ensure high sales efficiency</h3>
              <p>
                Distribute leads among the right sales reps based on course, location, availability, language, or
                performance record. Prioritize sales efforts whenever a learner shows high intent, and nurture them down
                the enrollment funnel.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Smart Views',
                  'Advanced Lead Distribution',
                  'Opportunity Management',
                  'User Management',
                  'Sales Tracking',
                  '360Â° Communication Suite'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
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
              <h3>Boost conversions with Modern Engagement Tools</h3>
              <p>
                Connect, communicate, and convert more with a powerful set of innovative solutions to boost student
                engagement and drive enrollment growth.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Engage one-on-one with WhatsApp Live Chat',
                  'Get real-time notifications on critical student actions',
                  'Scale outreach with voice broadcast campaigns',
                  'Provide 24/7 support to prospective students'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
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
              <span className="crm-lead-central-eyebrow">User Management</span>
              <h3>Take complete control with advanced user management</h3>
              <p>
                Define teams and hierarchy to group sales teams based on different geographies, courses, verticals, and
                other custom logics to enable data sharing based on permission. Mask your potential learner&apos;s data to
                securely manage it.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Role Based Access',
                  'Teams & Hierarchy Management',
                  'User Session and Audit Log',
                  'Data Masking',
                  'Restricted IP Access',
                  'Permission Template'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know more &rarr;</a>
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
              <span className="crm-lead-central-eyebrow">Sales Automation</span>
              <h3>Equip your sales teams to focus on selling</h3>
              <p>
                Automate mundane repetitive tasks your sales reps get caught in most of the times and allow them to do
                what matters the most: engaging leads to enrollment. Whether it&apos;s adding notes, marking follow-ups, or
                triggering sales communication based on learner activity, we have it all covered.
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
              <span className="crm-lead-central-eyebrow">Field Force Automation</span>
              <h3>Empower your sales reps on-ground</h3>
              <p>
                Equip your sales reps to track, plan, and contextually engage learners while on the move. From
                accessing leads, making calls, and adding voice notes to tracking visits and communications - it&apos;s
                everything you could ask for.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Mobile Admin Dashboard',
                  'In-App Calling',
                  'Geo Tracking and Route Planning',
                  'Automate Check-in & Check-outs',
                  'Mobile App - Field Force Tracking',
                  'Learner Caller ID'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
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
              <h3>Get the word out about your programs and courses</h3>
              <p>
                Automate your entire Marketing Communication efforts across channels like Email, SMS, or WhatsApp based
                on your potential learner&apos;s activity. Strategize the perfect outreach with advanced communication
                workflows that delivers a hyper-personalized experience.
              </p>

              <div className="crm-lead-central-features">
                {[
                  '360Â° Communication Suite',
                  'WhatsApp Business API',
                  'Remarketing Connectors',
                  'Purpose-built Education Chatbot',
                  'Drip Marketing Automation and Workflow Builder',
                  'Communication Performance Reports & Tracking'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know more &rarr;</a>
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
              <span className="crm-lead-central-eyebrow">Sales Reporting &amp; Performance Management</span>
              <h3>Measure, benchmark, &amp; enhance your sales team&apos;s efforts</h3>
              <p>
                Get 360Â° visibility into your sales team&apos;s performance. Know your best-performing sales agents, the
                bottlenecks that hold others back from converting more learners, and optimize your sales campaigns in
                real-time.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Real-Time Performance Tracking',
                  'Missed Opportunity Analysis',
                  'Sales Rep-wise Performance',
                  'Team-wise Reports',
                  'Calling Reports',
                  'Lead Engagement Reports'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know more &rarr;</a>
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
              <span className="crm-lead-central-eyebrow">Sales Notifications</span>
              <h3>Equip your sales teams to cross and up-sell courses</h3>
              <p>
                Intuitive AI features built into Meritto&apos;s EdTech CRM notify sales reps of cross-selling
                opportunities whenever there is one. Go further as you identify and enroll alumni who benefitted from a
                course previously to a newer course relevant to their career.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Smart Nudges',
                  'Real-Time Allocation',
                  'Cross-sell/Upsell Signals',
                  'Increased CLTV',
                  'ICP Identification'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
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
              <h3>Offer flexible EMI payment options</h3>
              <p>
                Eliminate the financial barriers for students and parents by enabling them to pay fees through
                short-term EMIs. And collect the upfront fee on day 1 from our loan partners, ensuring financial
                stability for your organization.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Secure the full fee upfront',
                  'Boost enrollment and retain students'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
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
              <span className="crm-lead-central-eyebrow">Campaign Management</span>
              <h3>Maximize your Marketing Campaign&apos;s ROI</h3>
              <p>
                Track, measure, and optimize the efficiency of all your enrollment marketing campaigns in real time and
                maximize the ROI from your marketing spends. Stay on top of your conversion tracking from inquiries and
                applications.
              </p>

              <div className="crm-lead-central-features">
                {[
                  'Campaign Dashboard',
                  'Comparative Benchmarking',
                  'Lead Verification Index',
                  'Channel & Inventory Classification',
                  'Mutually Exclusive Impact (MEI)',
                  'Source Performance Report'
                ].map((item) => (
                  <div className="crm-lead-central-feature" key={item}>
                    <span className="crm-lead-central-check">â—‹</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a href="/" className="know-more-link">Know more &rarr;</a>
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
          <h2>Everything you need to know about an EdTech CRM</h2>
          <p>
            Still wondering how our all-in-one platform for student acquisition, retention, and upselling can
            supercharge your enrollment process? Don&apos;t sweat it! We&apos;ve put together an informative video
            starring one of our enrollment experts!
          </p>

          <div className="crm-sales-video-frame">
            <iframe
              src="https://www.youtube.com/embed/i-qzZhPs66k?rel=0"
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
          <h2>Our partners market our product the best</h2>
          <p>
            After all, their reviews are from their <strong>first-hand experience</strong>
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
          <p>Get answers to frequently asked questions about Meritto&apos;s EdTech CRM.</p>

          <div className="crm-faq-list">
            {[
              'What is an Edtech CRM?',
              'What are the key features of Meritto’s EdTech CRM?',
              'What is the best CRM for EdTech?',
              'How does Meritto automate the learner acquisition process for the EdTech industry?',
              'Why do leading EdTech organizations trust Meritto?',
              'How does AI help automate repetitive sales tasks in the CRM?',
              'Why should one choose Meritto’s purpose-built EdTech CRM?',
              'What is a Sales Platform?',
              'What is a Marketing Platform?',
              'How is an EdTech CRM different from a Sales CRM?',
              'What makes Meritto’s EdTech CRM different from generic CRM software?'
            ].map((question) => (
              <button key={question} type="button" className="crm-faq-item">
                <span className="crm-faq-item-left">
                  <span className="crm-faq-check">âœ”</span>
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

      <Footer />
    </div>
  );
};

export default Team;
// Webpack trigger








