import React from 'react';
import './TeamLead.css';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Home, Lock, Users, Settings, Search, MessageCircle, Upload, PlusCircle, FileText, RefreshCcw, MonitorSmartphone, Filter, Activity, Share2, Phone, Plus, MessageSquare, User, Megaphone, Building, School, Baby, Backpack, Globe, Laptop, UserCheck, ShieldCheck, LineChart, MapPin, Fingerprint, KeyRound, Shield, Unlock, LayoutDashboard, Laptop2, BellRing, Image, MessageSquare as MessageSquareAlt, SwitchCamera, BarChart, PieChart, Target, Link as ExternalLink, ClipboardList, Calculator, Wallet, Mail } from 'lucide-react';

const Team = () => {
  const pipelineHighlights = [
    { iconColor: '#1ecc69', icon: Search, title: 'Lead Source Tracking', text: 'Track contributions from every source, channel, and partner touchpoint.' },
    { iconColor: '#3c78ff', icon: MonitorSmartphone, title: 'Responsive Landing Page Builder', text: 'Publish conversion-ready microsites without developer help.' },
    { iconColor: '#fbbf24', icon: MonitorSmartphone, title: 'Website Widget (Web Form)', text: 'Embed conversion forms that auto-enrich leads and prevent leakage.' },
    { iconColor: '#fb923c', icon: Activity, title: 'Lead Ad Connectors', text: 'Sync lead ads with your CRM in minutes, no manual CSV uploads.' },
    { iconColor: '#ec4899', icon: Megaphone, title: 'Remarketing Connectors', text: 'Power automated retargeting across email, WhatsApp, and paid ads.' },
    { iconColor: '#a855f7', icon: Share2, title: 'Conversion Tags Integration', text: 'Layer on conversion tracking tags for every campaign funnel.' }
  ];
  const salesHighlights = [
    { icon: FileText, color: '#f97316', title: 'Smart Views' },
    { icon: Activity, color: '#a855f7', title: 'Advanced Lead Distribution' },
    { icon: Phone, color: '#16a34a', title: 'Cloud Telephony Integration' },
    { icon: MessageSquare, color: '#2563eb', title: '360° Communication Suite' },
    { icon: PlusCircle, color: '#a78bfa', title: 'Tasks & Follow-Ups' },
    { icon: LineChart, color: '#f59e0b', title: 'Sales Reporting' }
  ];
  const fieldForceHighlights = [
    { icon: MonitorSmartphone, color: '#fb923c', title: 'Mobile Admin Dashboard' },
    { icon: Phone, color: '#3b82f6', title: 'In-App Calling' },
    { icon: MapPin, color: '#fbbf24', title: 'Geo Tracking and Route Planning' },
    { icon: Fingerprint, color: '#ec4899', title: 'Automate Check-in & Check-outs' },
    { icon: Globe, color: '#10b981', title: 'Mobile App – Field Force Tracking' },
    { icon: User, color: '#8b5cf6', title: 'Potential Student Caller ID' }
  ];
  const userHighlights = [
    { icon: KeyRound, color: '#fb923c', title: 'Role Based Access' },
    { icon: Users, color: '#10b981', title: 'Teams & Hierarchy Management' },
    { icon: Laptop2, color: '#f59e0b', title: 'User Activities Logs' },
    { icon: Shield, color: '#ec4899', title: 'Advanced Data Masking' },
    { icon: ShieldCheck, color: '#3b82f6', title: 'Restricted IP Access' },
    { icon: Unlock, color: '#a855f7', title: 'Permission Template' }
  ];
  const marketingHighlights = [
    { icon: MessageSquare, color: '#2563eb', title: '360° Communication Suite' },
    { icon: FileText, color: '#ec4899', title: 'Drag & Drop Email Template Builder' },
    { icon: LayoutDashboard, color: '#f97316', title: 'Responsive Email Template Gallery' },
    { icon: RefreshCcw, color: '#fbbf24', title: 'Drip Marketing Automation and Workflow Builder' },
    { icon: MonitorSmartphone, color: '#a855f7', title: 'Communication Performance Reports & Tracking' },
    { icon: Mail, color: '#10b981', title: 'Marketing Campaign Canvas' }
  ];
  const whatsappHighlights = [
    { icon: MessageCircle, color: '#a855f7', title: 'Automated Nurturing' },
    { icon: BellRing, color: '#2563eb', title: 'Instant Notifications' },
    { icon: Image, color: '#ec4899', title: 'Rich Media Messaging' },
    { icon: MessageSquareAlt, color: '#10b981', title: 'Custom Communication Templates' },
    { icon: SwitchCamera, color: '#fbbf24', title: 'Campaign Orchestration' },
    { icon: Phone, color: '#f97316', title: 'Live WhatsApp Conversations' }
  ];
  const campaignHighlights = [
    { icon: BarChart, color: '#f97316', title: 'Campaign Dashboard' },
    { icon: LineChart, color: '#10b981', title: 'Comparative Benchmarking' },
    { icon: UserCheck, color: '#2563eb', title: 'Lead Verification Index' },
    { icon: Share2, color: '#a855f7', title: 'Channel & Inventory Classification' },
    { icon: PieChart, color: '#ec4899', title: 'Mutually Exclusive Impact (MEI)' },
    { icon: Target, color: '#fb923c', title: 'Source Performance Report' }
  ];
  const reportHighlights = [
    { icon: LayoutDashboard, color: '#ec4899', title: 'Custom Dashboard' },
    { icon: FileText, color: '#a855f7', title: 'Report Builder' },
    { icon: Phone, color: '#f59e0b', title: 'Sales Productivity Report' },
    { icon: LineChart, color: '#10b981', title: 'Advanced Filters' },
    { icon: RefreshCcw, color: '#fb923c', title: 'Calling Reports' },
    { icon: MonitorSmartphone, color: '#2563eb', title: 'Lead Engagement Reports' }
  ];
  const paymentHighlights = [
    { icon: ClipboardList, color: '#ec4899', title: 'Extensive Payment Workflows' },
    { icon: ExternalLink, color: '#fbbf24', title: 'Generate Payment Links' },
    { icon: BellRing, color: '#2563eb', title: 'Automate Payment Reminders' },
    { icon: Wallet, color: '#f97316', title: 'Payment Settlement in Multiple Accounts' },
    { icon: LineChart, color: '#a855f7', title: 'Reconciliation & Settlement Reports' },
    { icon: Calculator, color: '#10b981', title: 'Automated GST & Surcharge Handling' }
  ];

  const handlePhoneInput = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
  };

  return (
    <div className="crm-sales-page">
      <Header />

      {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text">Education Crm</span> &raquo; <span className="breadcrumb-text">Lead Management System</span>
          </div>

          <h1 className="hero-heading">Scale your enrollments with our powerful Lead Management Platform</h1>

          <p className="hero-subheading">
            Centralize, manage, and distribute incoming leads from multiple sources to capture every opportunity and eliminate lead leakage and duplication.
          </p>
        </div>

        <div className="crm-hero-form-container">
        <div className="crm-hero-form-card">
          <h2>See Meritto's CRM in Action</h2>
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
                  onInput={handlePhoneInput}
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

      {/* Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Why do educational organizations need a Lead Management Platform?</h2>
          <p>
            Traditionally, educational organizations acquire admission leads and inquiries from various sources and manage them across multiple spreadsheets, tools, or point solutions. The absence of a centralized lead management system exacerbates industry-wide issues such as lead leakage and duplication, leading to increased marketing costs and missed opportunities.
          </p>
          <p>
            Meritto’s Lead Management Platform centralizes all your incoming leads and inquiries on a unified platform, ensuring no lost opportunities with zero lead leakage and duplication. Whether your leads come from online platforms, education fairs, social media, websites, walk-ins, or marketing agencies, Meritto eliminates duplication through primary, secondary, and tertiary source attribution. Empower your teams to effortlessly monitor lead source performance, verify leads, prioritize engagement, optimize lead nurturing workflows, and drive seamless admissions with the Meritto Mobile App. This significantly enhances what matters most in your admission cycle – growing enrollments.
          </p>
        </div>

        <section className="crm-zero-leakage">
          <div className="crm-zero-leakage-content">
            <h3>Ensure zero lead leakage</h3>
            <p>
              Every lead represents a valuable business opportunity. Centralize all your leads and inquiries from multiple sources onto a powerful, single-view dashboard for seamless management. Capture primary touchpoints from all lead sources, including websites, social media, marketing agencies, walk-ins, and education fairs, ensuring no lead is lost and maximizing cost efficiency.
            </p>
          </div>
          <div className="crm-zero-leakage-visual">
            <img
              src="https://www.meritto.com/wp-content/uploads/2021/06/lead-leakage.webp"
              alt="Funnel graphic showing lead capture"
              loading="lazy"
            />
          </div>
        </section>

        <div className="crm-centralized-copy">
          <h3>Centralize all your leads on one unified platform</h3>
          <p>
            Bring all your leads together on a unified platform--capturing walk-ins as well as leads generated through offline activities across campuses, branches, centers, and cities. Meritto's Lead Centralization Module eliminates duplicity and provides real-time visibility into a student's complete history. Data from various campuses, branches, or centers is automatically accessible to the Head Branch without the need for manual data transfer. Capture leads and inquiries in real-time from all your online and paid lead generation sources, incoming calls, social media, digital agencies, and more. Additionally, allow individual campuses, branches, or centers to upload offline data directly to the centralized repository.
          </p>
        </div>

        <div className="crm-lead-sources-section">
          <div className="crm-lead-sources-grid">
            <article className="crm-lead-source-card">
              <div className="crm-lead-source-icon">
                <MonitorSmartphone size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4>Widget</h4>
              <p>Embed smart widgets or inquiry forms anywhere on your website to capture every lead/ inquiry.</p>
            </article>
            <article className="crm-lead-source-card">
              <div className="crm-lead-source-icon">
                <Globe size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4>Social Media</h4>
              <p>Capture leads/ inquiries from social media campaigns directly on the platform.</p>
            </article>
            <article className="crm-lead-source-card">
              <div className="crm-lead-source-icon">
                <Phone size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4>Calls</h4>
              <p>Quickly add all incoming calls/ phone inquiries as leads and integrate your cloud telephony providers.</p>
            </article>
            <article className="crm-lead-source-card">
              <div className="crm-lead-source-icon">
                <Users size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4>Publishers or Digital Agencies</h4>
              <p>Get leads/ inquiries directly from publishers / digital agencies via redirection to your website or an API integration.</p>
            </article>
            <article className="crm-lead-source-card">
              <div className="crm-lead-source-icon">
                <MessageCircle size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4>Education Chatbot</h4>
              <p>Convert website visitors into leads and then into enrollments with Niaa, our purpose-built Education Chatbot.</p>
            </article>
            <article className="crm-lead-source-card">
              <div className="crm-lead-source-icon">
                <Building size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h4>Offline Campaigns</h4>
              <p>Upload all offline leads/ inquiries acquired from walk-ins, education fairs, seminars, etc.</p>
            </article>
          </div>
        </div>

        <div className="crm-lead-screenshot">
          <img
            src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/45-1.png"
            alt="Lead centralization experience"
            loading="lazy"
          />
        </div>

        <div className="crm-duplicate-section">
          <div className="crm-duplicate-copy">
            <h3>Eliminate lead duplication</h3>
            <p>
              When educational organizations acquire leads and inquiries from multiple sources, there is a high
              likelihood of receiving the same lead multiple times. Meritto eliminates lead duplication by capturing
              and tracking inquiries across three levels—primary, secondary, and tertiary source attribution. This
              ensures that your team can monitor lead source performance, optimize lead nurturing workflows, and
              facilitate seamless admissions without relying on traditional sales CRMs, ERPs, or third-party point
              solutions. Enhance your team’s productivity at both individual and branch/campus levels, ensuring no
              two admission counselors or sales representatives are engaging with the same prospect.
            </p>
          </div>
          <div className="crm-duplicate-visual">
            <img
              src="https://www.meritto.com/wp-content/uploads/2022/09/Eliminate-Lead-Duplication-1-1.png"
              alt="Primary, secondary, tertiary illustration"
              loading="lazy"  
            />
          </div>
        </div>

        <div className="crm-source-tracking-section">
        <div className="crm-source-visual">
          <img
            src="https://www.meritto.com/wp-content/uploads/2022/10/Zero-Lead-Duplicity.png"
            alt="Zero lead duplicity dashboard"
            loading="lazy"
          />
        </div>
          <div className="crm-source-copy">
            <h3>Innovative source tracking for zero lead duplicity</h3>
            <p>
              Meritto introduces industry-first, non-editable source attribution, ensuring full transparency and
              accountability in your admission process. The CRM captures lead and inquiry sources from the very first
              touchpoint as the Primary source, followed by Secondary, Tertiary, and beyond. This allows you to track
              multiple source levels without the need to upload leads or inquiries multiple times, completely
              eliminating lead duplication. Dynamic source attribution by Primary, Secondary, and Tertiary sources helps
              you accurately identify top-performing channels, enabling you to optimize your marketing ROI efficiently.
            </p>
          </div>
        </div>

        <div className="crm-verify-leads-section">
          <div className="crm-verify-copy">
            <h3>Auto-verify leads to optimize your efforts</h3>
            <p>
              Boost your team’s productivity by focusing their efforts on nurturing only high-quality leads and inquiries
              through Meritto’s exclusive “Student Intent Verification.” All leads centralized within the Meritto platform
              are automatically verified via email or SMS, filtering out high-quality, genuine prospects. This enables
              your team to concentrate on leads with strong intent, ultimately driving higher conversions. Low-intent
              leads or inquiries can be further allocated to branch or center-level nurturing teams using marketing
              automation, ensuring a more efficient lead management process.
            </p>
          </div>
          <div className="crm-verify-visual">
            <img
              src="https://www.meritto.com/wp-content/uploads/2022/09/Optimize-your-Efforts.png"
              alt="Verified lead illustration"
              loading="lazy"
            />
          </div>
        </div>

        <div className="crm-publisher-section">
          <div className="crm-publisher-visual">
            <img
              src="https://www.meritto.com/wp-content/uploads/2021/06/2021-06-04.gif"
              alt="Dynamic lead flow animation"
              loading="lazy"
            />
          </div>
          <div className="crm-publisher-copy">
            <h3>Ensure quality lead flow from publisher APIs</h3>
            <p>
              Enhance the quality of leads and inquiries entering your system with the Dynamic Lead Flow Algorithm. Simply
              set a minimum verification rate for leads as a benchmark, and watch the quality of your leads improve dynamically
              each day. This allows you to assess the authenticity of the lead generation source and adjust the number of leads
              shared via APIs based on their quality, ensuring a consistent flow of high-quality leads into your system.
            </p>
          </div>
        </div>

        <div className="crm-mobile-app-section">
          <div className="crm-mobile-copy">
            <h3>Manage your leads on the go with the Mobile App</h3>
            <p>
              Whether your admission counselors or sales representatives are working from home, on the ground, at education fairs,
              or on campus, they can easily upload all the leads/ inquiries through a quick lead or get a QR code scanned by
              prospects. Everything is just a tap away.
            </p>
            <a href="/" className="crm-mobile-cta">Know More <span>&rarr;</span></a>
          </div>
          <div className="crm-mobile-visual">
            <img
              src="https://www.meritto.com/wp-content/uploads/2021/06/Mobile-App-Use-min.webp"
              alt="Mobile app lead management"
              loading="lazy"
            />
          </div>
        </div>

        <div className="crm-quick-filters-section">
          <div className="crm-quick-filters-visual">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/quick-filter.png"
              alt="Quick filters dashboard"
              loading="lazy"
            />
          </div>
          <div className="crm-quick-filters-copy">
            <h3>Quickly apply your go-to filters for efficient lead nurturing</h3>
            <p>
              With Quick Filters in Meritto’s CRM, you can accelerate your lead nurturing process effortlessly. With easy access
              to filters at the forefront, you can apply the most frequently used ones in seconds, accelerating your nurturing workflow.
              This intuitive feature ensures your team can quickly tap into essential insights they need, allowing them to stay focused on
              what truly matters—connecting with leads and maximizing productivity.
            </p>
            <a href="/" className="crm-quick-filters-link">Watch this video to see it in action</a>
          </div>
        </div>

        <div className="crm-advanced-filters-section">
          <div className="crm-advanced-filters-copy">
            <h3>Prioritize engagement with advanced filters</h3>
            <p>
              Once you’ve acquired your leads, it’s time you make the most of them. Run an advanced search based on multiple advanced filters
              ranging from field characteristics, source, last activity, payment status and more. Save the filters that you have set so you can
              revisit your prospects again anytime with a single click.
            </p>
          </div>
          <div className="crm-advanced-filters-visual">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Priortise-Engagement-with-Advance-Filtres.png"
              alt="Advanced filters interface"
              loading="lazy"
            />
          </div>
        </div>

        <div className="crm-nurture-section">
          <div className="crm-nurture-visual">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2022/10/360-1.png"
              alt="Omni-channel nurture illustration"
              loading="lazy"
            />
          </div>
          <div className="crm-nurture-copy">
            <h3>Nurture your leads efficiently to convert more</h3>
            <p>
              Personalize nurturing and engage with your prospects through multiple touch points via marketing automation. Intelligent nudges
              built into the platform decrease your response time and ensure that your team intervenes, at the right time. Deliver engaging
              omni-channel communication that helps you nurture your prospects, amplify your brand, and shorten the inquiry-to-enrollment journey.
            </p>
            <a href="/" className="crm-nurture-link">Know More <span>&rarr;</span></a>
          </div>
        </div>

        <div className="crm-reassign-section">
          <div className="crm-reassign-copy">
            <h3>Reassign your student leads to the right hands, fast and easy</h3>
            <p>
              Effortlessly reassign student leads to the right team members with Bulk Lead Reassignment. Whether based on stage, course,
              or other criteria, you can quickly distribute leads among counselors, boosting your team’s productivity. You can also
              customize the reassignment process to suit your needs—add new owners, and replace existing ones, ensuring none are unattended
              and every opportunity is maximized—all while receiving real-time updates and maintaining full visibility over your lead management.
            </p>
          </div>
          <div className="crm-reassign-visual">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Reassign-your-studentleads-to-the-right-hands-fast-and-Easy.png"
              alt="Reassign lead modal"
              loading="lazy"
            />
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
      {/* FAQ Section */}
      <section className="crm-faq-section alt-style">
        <div className="crm-faq-container">
          <h2>Lead Management FAQs</h2>
          <p>Everything you need to know about scaling admissions with Meritto&apos;s lead management platform.</p>

          <div className="crm-faq-list alt">
            {[
              'What role does AI play in Meritto’s Lead Management System?',
              'Is Meritto’s Lead Management System scalable for growing institutions?',
              'What is an education lead management system?',
              'What are the essential features of a lead management system?',
              'What challenges do institutions face without a lead management system?',
              'How does Meritto’s Lead Management system help enrollments?',
              'How quickly can Meritto onboard our teams?',
              'Can Meritto integrate with your marketing stack?'
            ].map((question) => (
              <button key={question} type="button" className="crm-faq-item alt">
                <span className="crm-faq-item-left">
                  <span className="crm-faq-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <rect width="100%" height="100%" rx="6" fill="#0ec168" />
                      <path d="M8.4 12.6 10.6 14.8 15.6 9.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </span>
                  <span className="crm-faq-question">{question}</span>
                </span>
                <Plus className="crm-faq-plus-icon" size={26} strokeWidth={3} aria-hidden="true" />
              </button>
            ))}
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


      {/* Floating Chat Widget */}
    </div>
  );
};

export default Team;


