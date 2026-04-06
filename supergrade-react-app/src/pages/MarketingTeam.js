import React from 'react';
import './Team.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Home, Lock, Users, Settings, Search, Bell, MapPin, MessageCircle, MoreHorizontal, Upload, PlusCircle, Download, FileText, RefreshCcw, Eye, ArrowRightLeft, Menu, Mail, History, MonitorSmartphone, Filter, Activity, Share2, Clock, Phone, Plus, MessageSquare, ChevronRight, User, Megaphone } from 'lucide-react';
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
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text">Education Crm For Enrollment Marketing Team</span>
          </div>

          <h1 className="hero-heading">
            Enrollment Marketing
          </h1>

          <p className="hero-subheading">
            Attract the right audience, automate hyper-personalized communications, and do everything else to maximize the ROI.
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
                <input
                  type="tel"
                  placeholder="Mobile Number *"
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
          <h2>Purpose-built for enrollment marketing teams in educational organizations</h2>
          <p>Automate your everyday marketing tasks, nurture students across channels, track campaign performances in real time, and successfully manage your marketing activities across various channels. With Meritto’s powerful yet easy-to-use solutions, you’re in control of marketing in one single place.</p>
          <div className="crm-features-subhead">
            <h3>Get all that your marketing teams need to attract, engage, and enroll</h3>
            <p>Equip and empower your marketing team to focus on what matters the most – candidate experience, and scale your enrollments like never before.</p>
          </div>
        </div>

        <div className="crm-features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Users color="#3c3ea5" size={34} /></div>
            <h3>Centralize data from all sources</h3>
            <p>App installs, landing page, social media, API, or an online inquiry– capture and centralize leads on a single platform.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Filter color="#3c3ea5" size={34} /></div>
            <h3>Segment &amp; Remarketing</h3>
            <p>Curate custom audience segments to strategically target and make your marketing and remarketing campaigns more effective.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><MessageCircle color="#3c3ea5" size={34} /></div>
            <h3>Hyper-personalized communication</h3>
            <p>Automate all your enrollment marketing communications using predefined templates or curate your own personalized ones to nurture leads.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Activity color="#3c3ea5" size={34} /></div>
            <h3>Identify star performers and bottlenecks</h3>
            <p>Pinpoint and close gaps with your campaigns and publishers. Identify bottlenecks, and take corrective actions in real-time.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><MonitorSmartphone color="#3c3ea5" size={34} /></div>
            <h3>Engage your inbound traffic</h3>
            <p>Convert all inbound and advertising traffic into qualified student leads by contextually engaging with them on your website.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Megaphone color="#3c3ea5" size={34} /></div>
            <h3>Boost your campaign’s ROI</h3>
            <p>Optimize your marketing campaigns, track performance, and increase ROI with data-driven insights.</p>
          </div>
        </div>
      </section>

      {/* Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Centralize all leads from app installs, landing pages, social media, API, and more</h2>
          <p>Get a 360° view of all your leads in one single window so you can track and benchmark performances without having to switch between too many tabs or maintain multiple sheets. Ensure zero lead leakage and duplicity!</p>
        </div>

        <div className="dashboard-container-wrapper">
          <div className="dashboard-mockup">
            {/* Dashboard Header Bar */}
            <div className="dash-header">
              <div className="dash-logo">
                <span className="logo-dot blue-dot"></span>
                <span className="logo-dot pink-dot"></span>
                <span className="logo-dot yellow-dot"></span>
                <span className="logo-text">meritto</span>
              </div>
              <div className="dash-search">
                <Search size={14} color="#9ca3af" />
                <input type="text" placeholder="Search" />
              </div>
              <div className="dash-header-actions">
                <MoreHorizontal size={20} color="white" />
              </div>
            </div>

            {/* Dashboard Layout */}
            <div className="dash-layout">
              {/* Sidebar */}
              <div className="dash-sidebar">
                <div className="sidebar-icon"><Menu size={20} /></div>
                <div className="sidebar-icon active-icon"><Home size={20} /></div>
                <div className="sidebar-icon"><Mail size={20} /></div>
              </div>

              {/* Main Content Area */} 
              <div className="dash-main">
                <div className="dash-top-bar">
                  <h3>Lead Manager <span className="blue-circle-icon"></span></h3>
                  <div className="dash-top-actions">
                    <Search size={18} color="#9ca3af" />
                    <span className="filter-icon"></span>
                    <Upload size={18} color="#9ca3af" />
                  </div>
                </div>

                <div className="dash-action-btn-container">
                  <button className="dash-action-btn">Action <span>&#711;</span></button>
                </div>

                {/* Table Mockup */}
                <div className="dash-table-wrapper">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th></th>
                        <th>Registered Name</th>
                        <th>Registered Email</th>
                        <th>Registered Mobile</th>
                        <th>Primary Registration Campaign</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { init: 'P', name: 'Rahul Kumar', camp: 'direct/direct/direct', active: true },
                        { init: 'T', name: 'Rohan Sharma', camp: 'publisher A/banner/launch', active: false },
                        { init: 'S', name: 'Radhika Jain', camp: 'referral/TOl/article', active: false },
                        { init: 'P', name: 'Khushi Gupta', camp: 'organic/google/search', active: true },
                        { init: 'P', name: 'Shruti Singh', camp: 'google/searchAd/BTech', active: true },
                        { init: 'S', name: 'Vansh Kapoor', camp: 'facebook/leadAd/BBA', active: false },
                        { init: 'T', name: 'Javed Ansari', camp: 'walk-in/QRCode/frontdesk', active: false },
                        { init: 'S', name: 'Aakriti Gupta', camp: 'organic/bing/search', active: false },
                        { init: 'P', name: 'Jyoti Mishra', camp: 'telephony/inbound/NA', active: true }
                      ].map((row, i) => (
                        <tr key={i}>
                          <td className={row.active ? "active-row-mark" : ""}><span className={`init-circle init-${row.init}`}>{row.init}</span></td>
                          <td className="font-medium">{row.name}</td>
                          <td className="text-gray">******@gmail.com</td>
                          <td className="text-green">@*********</td>
                          <td className="text-gray">{row.camp}</td>
                          <td><div className="action-circle"><Settings size={12} color="#3b82f6" /></div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Floating UI Elements matching the mockup */}

          {/* Top Right Dropdown 1 */}
          <div className="floating-ui-box top-right-1">
            <div className="floating-item"><FileText size={14} color="#9ca3af" /> Bulk Offline Upload</div>
            <div className="floating-item"><PlusCircle size={14} color="#3b82f6" /> Add Quick Lead</div>
          </div>

          {/* Top Right Dropdown 2 */}
          <div className="floating-ui-box top-right-2">
            <div className="floating-item"><Download size={14} color="#3b82f6" /> Download Leads</div>
            <div className="floating-item"><MessageCircle size={14} color="#9ca3af" /> Communicate</div>
            <div className="floating-item"><RefreshCcw size={14} color="#9ca3af" /> Change Lead Stage</div>
          </div>

          {/* Bottom Right Dropdown */}
          <div className="floating-ui-box bottom-right-menu">
            <div className="floating-item"><MessageCircle size={14} color="#9ca3af" /> Communicate</div>
            <div className="floating-item"><Eye size={14} color="#9ca3af" /> View Application</div>
            <div className="floating-item"><ArrowRightLeft size={14} color="#3b82f6" /> Re-assign Lead</div>
            <div className="floating-item"><MessageCircle size={14} color="#9ca3af" /> View Queries</div>
            <div className="floating-item"><History size={14} color="#3b82f6" /> View Activity</div>
          </div>

          {/* Left Side Profile Card */}
          <div className="floating-ui-box left-profile-card">
            <div className="profile-header">
              <div className="profile-avatar"><Users size={24} color="#f43f5e" /></div>
              <div className="profile-info">
                <div className="p-name">Name: <span className="strong">Rahul Kumar</span></div>
                <div className="p-mobile">Mobile: <span className="strong">99XXXXXXX7</span></div>
              </div>
            </div>
            <div className="profile-details">
              <div>City: <span className="strong">Gurugram</span></div>
              <div>State: <span className="strong">Haryana</span></div>
              <div className="p-light">User Registration Date: 16/08/2020</div>
              <div className="p-light">User Registration Time: 04:15:47 PM</div>
            </div>
            <div className="profile-score">
              <div className="score-circle">6</div>
              <div className="score-info">
                <div>Lead Stage: <span className="strong">Untouched</span></div>
                <div>Last Activity: <span className="strong">Today</span></div>
              </div>
            </div>
          </div>

          <div className="floating-ui-box left-info-card">
            P/S/T Signifies the instance of the<br />lead captured in the CRM
          </div>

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
      <section className="crm-upsell-section">
        <div className="roi-pre-grid">
          <div className="roi-pre-card">
            <div className="roi-pre-icon"><Filter size={28} color="#4f46e5" /></div>
            <div>
              <h4>Centralize Data<br /><span className="subtitle">across Sources</span></h4>
            </div>
          </div>
          <div className="roi-pre-card">
            <div className="roi-pre-icon"><Share2 size={28} color="#4f46e5" /></div>
            <div>
              <h4>Segment<br /><span className="subtitle">Audiences</span></h4>
            </div>
          </div>
          <div className="roi-pre-card">
            <div className="roi-pre-icon"><Activity size={28} color="#4f46e5" /></div>
            <div>
              <h4>Dynamically<br /><span className="subtitle">Allocate Leads</span></h4>
            </div>
          </div>
        </div>

        <div className="equip-link-wrapper">
          <a href="/" className="know-more-link">Know More &rarr;</a>
        </div>

        <div className="crm-dashboard-header">
          <h2>Build visually appealing marketing templates in minutes</h2>
          <p>
            Say goodbye to the days when you needed IT's help to code your emails! Say hello to a no-coding drag &amp; template builder that you can use to create impactful marketing collaterals and engage your potential students better.
          </p>
          <div className="equip-visual-wrapper">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/02/Marketing-Team-Assests_0006_Build-visually-appealing-marketing-templates-in-minutes.png"
              alt="Marketing templates builder preview"
              className="equip-mockup-image"
              loading="lazy"
            />
          </div>

          <div className="templates-feature-grid">
            <div className="templates-feature-card">
              <div className="templates-feature-icon">
                <FileText size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Setup Landing<br /><span className="subtitle">Pages from scratch</span></h4>
            </div>
            <div className="templates-feature-card">
              <div className="templates-feature-icon">
                <Mail size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Drag and drop<br /><span className="subtitle">Email Builder</span></h4>
            </div>
          </div>
        </div>

        <div className="crm-dashboard-header">
          <h2>Get the word out about your programs and courses</h2>
          <p>
            Automate your entire Marketing Communication efforts across channels like Email, SMS, or WhatsApp based on your potential student's activity. Strategize the perfect outreach with advanced communication workflows that delivers a hyper-personalized experience.
          </p>
          <div className="equip-visual-wrapper">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Marketing-Team-Assests_0010_Get-the-word-out-about-your-programs-and-courses-1-1.png"
              alt="Marketing communication workflows preview"
              className="equip-mockup-image"
              loading="lazy"
            />
          </div>

          <div className="comm-feature-grid">
            <div className="comm-feature-card comm-feature-card-accent">
              <div className="comm-feature-icon">
                <MessageSquare size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>360&#176; Communication<br /><span className="subtitle">Suite</span></h4>
            </div>
            <div className="comm-feature-card comm-feature-card-accent">
              <div className="comm-feature-icon">
                <Phone size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>WhatsApp Business<br /><span className="subtitle">API</span></h4>
            </div>
            <div className="comm-feature-card">
              <div className="comm-feature-icon">
                <RefreshCcw size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Drip Marketing Automation<br /><span className="subtitle">and Workflow Builder</span></h4>
            </div>
            <div className="comm-feature-card">
              <div className="comm-feature-icon">
                <MonitorSmartphone size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Communication Performance<br /><span className="subtitle">Reports &amp; Tracking</span></h4>
            </div>
          </div>

          <div className="equip-link-wrapper">
            <a href="/" className="know-more-link">Know More &rarr;</a>
          </div>
        </div>

        <div className="crm-dashboard-header">
          <h2>Make the most of your inbound traffic</h2>
          <p>
            Put the smartest admission counselor to work who can convert all inbound and advertising traffic into qualified leads by contextually engaging with them on your website. Uncover intent signals and increase your ROI.
          </p>
          <div className="equip-visual-wrapper">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Marketing-Team-Assests_0000_Make-the-most-of-your-inbound-traffic-1.png"
              alt="Inbound traffic conversion preview"
              className="equip-mockup-image"
              loading="lazy"
            />
          </div>

          <div className="comm-feature-grid">
            <div className="comm-feature-card">
              <div className="comm-feature-icon">
                <User size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Intent-verified<br /><span className="subtitle">Lead Generation</span></h4>
            </div>
            <div className="comm-feature-card">
              <div className="comm-feature-icon">
                <MessageCircle size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Contextual Nurturing<br /><span className="subtitle">24x7</span></h4>
            </div>
            <div className="comm-feature-card">
              <div className="comm-feature-icon">
                <Share2 size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Omni-channel<br /><span className="subtitle">Presence</span></h4>
            </div>
            <div className="comm-feature-card">
              <div className="comm-feature-icon">
                <MonitorSmartphone size={26} color="#111827" strokeWidth={2} />
              </div>
              <h4>Real-time ROI<br /><span className="subtitle">Dashboard</span></h4>
            </div>
          </div>

          <div className="equip-link-wrapper">
            <a href="/" className="know-more-link">Know More &rarr;</a>
          </div>
        </div>

        <div className="crm-dashboard-header">
          <h2>Maximize your Marketing Campaign's ROI</h2>
          <p>Track, measure, and optimize the efficiency of all your enrollment marketing campaigns in real-time and maximize the ROI from your marketing spending. Stay on top of your conversion tracking from inquiries to applications.</p>
        </div>

        <div className="equip-visual-wrapper">
          <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Marketing-Team-Assests_0005_Maximize-your-Marketing-Campaigns-ROI-1-1.png" alt="Campaign manager dashboard" className="equip-mockup-image" />
        </div>

        <div className="roi-feature-grid">
          <div className="roi-feature-card">
            <div className="roi-feature-icon"><Search size={26} color="#111827" strokeWidth={2.2} /></div>
            <div className="roi-feature-text">
              <span>Conversion</span>
              <span>Tracking</span>
            </div>
          </div>
          <div className="roi-feature-card">
            <div className="roi-feature-icon"><MonitorSmartphone size={26} color="#111827" strokeWidth={2.2} /></div>
            <div className="roi-feature-text">
              <span>Property Wise</span>
              <span>Tracking</span>
            </div>
          </div>
          <div className="roi-feature-card">
            <div className="roi-feature-icon"><Activity size={26} color="#111827" strokeWidth={2.2} /></div>
            <div className="roi-feature-text">
              <span>Benchmark your</span>
              <span>Admissions Marketing</span>
            </div>
          </div>
        </div>

        <div className="equip-link-wrapper">
          <a href="/" className="know-more-link">Know More &rarr;</a>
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
                  'https://www.meritto.com/wp-content/uploads/2021/04/admission-min.webp'
              },
              {
                label: 'Finance',
                bgClass: 'team-card-finance',
                avatar:
                  'https://www.meritto.com/wp-content/uploads/2021/04/counseling-min.webp'
              },
              {
                label: 'IT',
                bgClass: 'team-card-it',
                avatar:
                  'https://www.meritto.com/wp-content/uploads/2021/04/finance-min.webp'
              },
              {
                label: 'Management',
                bgClass: 'team-card-management',
                avatar:
                  'https://www.meritto.com/wp-content/uploads/2021/04/it-min.webp'
              },
              {
                label: 'Marketing',
                bgClass: 'team-card-marketing',
                avatar:
                  'https://www.meritto.com/wp-content/uploads/2021/04/management-min.webp'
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

      {/* Sales Platform Video Section */}
      <section className="crm-sales-video-section">
        <div className="crm-sales-video-container">
          <h2>Meritto&apos;s Enrollment Marketing Platform explained in minutes!</h2>
          <p>
            Discover how our platform empowers marketing teams in education organizations to attract the right
            students and learners, automate hyper-personalized communications, maximize ROI, and more, helping
            them grow their enrollments with ease.
          </p>

          <div className="crm-sales-video-frame">
            <iframe
              src="https://www.youtube.com/embed/6JppNiRwrW0?rel=0"
              title="Meritto Enrollment Marketing Platform explained"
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
          <p>Get answers to frequently asked questions about Meritto&apos;s admission management software.</p>

          <div className="crm-faq-list">
            {[
              'How can Enrollment Marketers reduce their CAC?',
              'What are the Top Enrollment Marketing Strategies?',
              'How can automation help Enrollment Marketing teams in Educational Organizations?',
              "How does Meritto’s AI engine improve the ROI of enrollment marketing campaigns?",
              "How does Meritto’s AI-powered platform personalize student communication at scale?"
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


