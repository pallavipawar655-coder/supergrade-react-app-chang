import React from 'react';
import './EduCRM.css';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Home, Lock, Users, Settings, Search, MessageCircle, Upload, PlusCircle, FileText, RefreshCcw, MonitorSmartphone, Filter, Activity, Share2, Phone, Plus, MessageSquare, User, Megaphone, Building, School, Baby, Backpack, Globe, Laptop, UserCheck, ShieldCheck, LineChart, MapPin, Fingerprint, KeyRound, Shield, Unlock, LayoutDashboard, Laptop2, BellRing, Image, MessageSquare as MessageSquareAlt, SwitchCamera, BarChart, PieChart, Target, Link as ExternalLink, ClipboardList, Calculator, Wallet, Mail } from 'lucide-react';

const Team = () => {
  const heroTargets = [
    { icon: Building, label: 'Higher Education Institutions', color: '#32a95d' },
    { icon: School, label: 'K12 Schools', color: '#6ec8c7' },
    { icon: Baby, label: 'Play & Pre-Schools', color: '#fd82c8' },
    { icon: Backpack, label: 'Coaching & Training Centres', color: '#f6a859' },
    { icon: Globe, label: 'Study Abroad Consultants', color: '#f16f65' },
    { icon: Laptop, label: 'EdTech Companies', color: '#f15f9b' }
  ];
  const coreFeatures = [
    { icon: Users, title: 'Lead Centralization', description: 'Centralize leads from installs, landing pages, social media, and partner sources.' },
    { icon: Activity, title: 'Lead Intelligence', description: 'Track engagement, sentiment, and intent to prioritize high-value conversations.' },
    { icon: MessageCircle, title: 'Marketing Communication & Automation', description: 'Launch multi-channel journeys with drag-and-drop builders and AI templates.' },
    { icon: Phone, title: 'WhatsApp Business API', description: 'Automate WhatsApp conversations with native verification and templated replies.' },
    { icon: Megaphone, title: 'Campaign Management', description: 'Orchestrate paid, organic, and partner campaigns from a single canvas.' },
    { icon: MonitorSmartphone, title: 'Sales Performance Reports & Analytics', description: 'Measure conversion velocity, funnel health, and counselor productivity.' },
    { icon: Share2, title: 'Payment Management', description: 'Capture payments, track reconciliations, and share receipts in a tap.' },
    { icon: MessageSquare, title: 'Enrollment & Conversion Automation', description: 'Trigger nurture flows, score leads, and auto-assign by intent or availability.' }
  ];
  const pipelineHighlights = [
    { iconColor: '#1ecc69', icon: Search, title: 'Lead Source Tracking', text: 'Track contributions from every source, channel, and partner touchpoint.' },
    { iconColor: '#3c78ff', icon: MonitorSmartphone, title: 'Responsive Landing Page Builder', text: 'Publish conversion-ready microsites without developer help.' },
    { iconColor: '#fbbf24', icon: MonitorSmartphone, title: 'Website Widget (Web Form)', text: 'Embed conversion forms that auto-enrich leads and prevent leakage.' },
    { iconColor: '#fb923c', icon: Activity, title: 'Lead Ad Connectors', text: 'Sync lead ads with your CRM in minutes, no manual CSV uploads.' },
    { iconColor: '#ec4899', icon: Megaphone, title: 'Remarketing Connectors', text: 'Power automated retargeting across email, WhatsApp, and paid ads.' },
    { iconColor: '#a855f7', icon: Share2, title: 'Conversion Tags Integration', text: 'Layer on conversion tracking tags for every campaign funnel.' }
  ];
  const nurturingHighlights = [
    { icon: MonitorSmartphone, color: '#a855f7', title: 'One View Lead Profile' },
    { icon: UserCheck, color: '#f59e0b', title: 'Lead Verification' },
    { icon: Settings, color: '#16a34a', title: 'Custom Fields & Tabs' },
    { icon: Activity, color: '#2563eb', title: 'Sales Signals (Lead Score and Strength)' },
    { icon: Upload, color: '#fb7185', title: 'Bulk Offline Upload/Quick Add' },
    { icon: ShieldCheck, color: '#ec4899', title: 'Duplicate Blocking' }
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
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text">Education Crm</span>
          </div>

          <h1 className="hero-heading">Education CRM</h1>

          <p className="hero-subheading">
            Convert more potential students as you super-charge your Sales, Marketing, and Operation teams to be
            smart, productive, and fast.
          </p>

          <div className="hero-tailored">
            <p className="hero-tailored-heading">
              Tailored for all fast-growing educational organizations looking to scale
            </p>
            <div className="hero-tailored-grid">
              {heroTargets.map((target) => {
                const Icon = target.icon;
                return (
                  <div className="hero-tailored-item" key={target.label}>
                    <div className="hero-target-icon">
                      <Icon size={20} color={target.color} />
                    </div>
                    <span>{target.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="crm-hero-form-container">
          <div className="crm-hero-form-card">
            <h2>See our Education CRM in Action</h2>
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
              <Link to="/DemoForm" className="btn-primary">
            Request a Demo
          </Link>
            </form>
          </div>
          {/* Side badge aligned to right of the screen */}
          <div className="side-badge">Get a Callback</div>
        </div>
      </main>

      {/* Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Fits and adapts to the way your enrollment teams work</h2>
          <p>The Meritto Education CRM is purpose-built for the education sector, in contrast to typical B2B Sales CRMs which are generally tailored for companies selling to other organizations. Meritto provides a range of features including Sales Execution & Automation, Sales Tracking & Performance, Marketing Automation, and an Integrated Payment Platform. These features empower your teams to effectively manage high-speed enrollments.</p>
          <div className="core-features-section">
            <div className="core-features-header">
              <span>Core Features</span>
              <h3>An end-to-end Education CRM to centralize, engage, and convert your potential students</h3>
              <p>Know all about the top features you could use to boost your enrollments</p>
            </div>
        <div className="core-features-grid">
          {coreFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div className="core-feature-card" key={feature.title}>
                <div className="core-feature-icon">
                  <Icon size={28} color="#f15a5a" />
                    </div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="nurture-section">
          <div className="nurture-grid">
            {nurturingHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="nurture-card" key={item.title}>
                  <div className="nurture-icon" style={{ borderColor: item.color }}>
                    <Icon size={32} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
          <div className="nurture-text">
            <span>Lead Nurturing</span>
            <h3>Get actionable sales insights from lead profiles</h3>
            <p>
              Get a complete view of your potential student&apos;s journey from the first touch point in a single place and hyper-personalize your sales engagement and sales communication efforts based on a potential student&apos;s profile details, behavior, and activity.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
        </div>

        <div className="sales-section">
          <div className="sales-text">
            <span>Sales Management &amp; Sales Automation</span>
            <h3>Equip your sales teams to focus on selling</h3>
            <p>
              Distribute leads to sales reps using various custom logics based on conversion performance, language, pin code or courses and automate mundane repetitive tasks. Keep a tab on your sales teams’ performance to analyze their efforts and results.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
          <div className="sales-grid">
            {salesHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="sales-card" key={item.title}>
                  <div className="sales-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>



        <div className="field-force-section">
          <div className="field-force-grid">
            {fieldForceHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="field-force-card" key={item.title}>
                  <div className="field-force-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
          <div className="field-force-text">
            <span>Field Force Automation</span>
            <h3>Empower your sales reps on-ground</h3>
            <p>
              Equip your sales reps to track, plan, and contextually engage potential students while on the move. From accessing leads, making calls, and adding voice notes to tracking visits and communications– it’s everything you could ask for.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
        </div>

        <div className="user-section">
          <div className="user-text">
            <span>User Management</span>
            <h3>Take complete control with advanced user management</h3>
            <p>
              Define teams and hierarchy to group sales teams based on different geographies, courses, verticals, and other custom logics to enable data sharing based on permission. Mask your potential student&apos;s data to securely manage it.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
          <div className="user-grid">
            {userHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="user-card" key={item.title}>
                  <div className="user-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="marketing-section">
          <div className="marketing-grid">
            {marketingHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="marketing-card" key={item.title}>
                  <div className="marketing-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="whatsapp-section">
          <div className="whatsapp-grid">
            {whatsappHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="whatsapp-card" key={item.title}>
                  <div className="whatsapp-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
          <div className="whatsapp-text">
            <span>WhatsApp Business API</span>
            <h3>Leverage WhatsApp Business API for dynamic engagements</h3>
            <p>
              Engage potential students on their preferred platform— WhatsApp. Create your own custom template and automate hyper-personalized outreach efforts. Maximize your sales rep&apos;s productivity, optimize your marketing ROI, and grow your enrollments!
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
        </div>

        <div className="campaign-section">
          <div className="campaign-grid">
            {campaignHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="campaign-card" key={item.title}>
                  <div className="campaign-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
          <div className="campaign-text">
            <span>Campaign Management</span>
            <h3>Maximize your Marketing Campaign’s ROI</h3>
            <p>
              Track, measure, and optimize the efficiency of all your enrollment marketing campaigns in real time and maximize the ROI from your marketing spends. Stay on top of your conversions from inquiries and applications.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
        </div>

        <div className="report-section">
          <div className="report-text">
            <span>Sales Performance Reports &amp; Analytics</span>
            <h3>Track your sales reps’ performance in a click</h3>
            <p>
              Get 360° visibility of your sales team’s productivity as you track their conversions, engagement, and calling reports on a single powerful dashboard. Access team, course, and area-wise performance report to identify top-performing sales agents and bottlenecks holding others back.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
          </div>
          <div className="report-grid">
            {reportHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="report-card" key={item.title}>
                  <div className="report-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="payment-section">
          <div className="payment-grid">
            {paymentHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div className="payment-card" key={item.title}>
                  <div className="payment-icon" style={{ borderColor: item.color }}>
                    <Icon size={30} color={item.color} />
                  </div>
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
          <div className="payment-text">
            <span>Payment Management</span>
            <h3>Simplify fee management with an in-built payment platform</h3>
            <p>
              Whether it’s automating fee collection and settlements, offering multiple payment options, collecting fees upfront, optimizing cash flow, or parent communication, it covers everything.
            </p>
            <button type="button" className="pipeline-link">Learn more &rarr;</button>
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
      {/* Sales Platform Video Section */}
      <section className="crm-sales-video-section">
        <div className="crm-sales-video-container">
          <h2>Discover the power of Education CRM in minutes!</h2>
          <p>
            Let our enrollment guru guide you through the ins and outs of an Education CRM. Get ready for a quick
            and easy ride to understand everything it has to offer!
          </p>

          <div className="crm-sales-video-frame">
            <iframe
              src="https://www.youtube.com/embed/olSitLGkUb4"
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
              'What is an Education CRM?',
              "What are the key features of Meritto’s Education CRM?",
              'Can Meritto’s Education CRM integrate with learning management systems, payment gateways, and marketing tools?',
              'What is an Enrollment Cloud?',
              "Who could use Meritto’s Enrollment Solutions?",
              'How can AI improve student engagement in the admissions process?',
              "How does Meritto’s AI help institutions scale their admissions processes?",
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
            <Link to="/DemoForm" className="btn-primary">
            Schedule a Demo
          </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <Footer />


      {/* Floating Chat Widget */}
    </div>
  );
};

export default Team;


