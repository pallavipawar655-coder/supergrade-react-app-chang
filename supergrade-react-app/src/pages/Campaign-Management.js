import React from 'react';
import './Campaign.css';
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
import {
  BadgeCheck,
  ChartColumn,
  Home,
  Lock,
  MessageCircle,
  MonitorCog,
  ScanSearch,
  UserRound,
  UsersRound
} from 'lucide-react';

const campaignHighlights = [
  {
    icon: UserRound,
    title: 'Source Classification',
    description: 'Auto-categorize leads/ inquiries into different sources with smart inquiry widgets.'
  },
  {
    icon: MonitorCog,
    title: 'Quality Lead Intake',
    description: 'Auto-verify quality leads/ inquiries dynamically.'
  },
  {
    icon: ScanSearch,
    title: 'Conversion Rate Optimization',
    description: 'Optimize lead to enrollment trends based on origin, source, disposition, activity, etc.'
  },
  {
    icon: BadgeCheck,
    title: 'KPI Driven Accountability',
    description: 'Drive accountability with publishers based on Cost Per Verified Lead or Cost Per Primary Verified Lead.'
  },
  {
    icon: ChartColumn,
    title: 'Top Channel & Publishers',
    description: 'Identify and optimize the performance of all your lead/ inquiry sources.'
  },
  {
    icon: UsersRound,
    title: 'Source to Enrollment Mapping',
    description: 'Track leads to enrollments from your different sources at every stage of your admission process.'
  }
];

const dashboardHighlights = [
  { title: 'Conversion Rates', icon: BadgeCheck, active: true },
  { title: 'Source Attribution', icon: UsersRound },
  { title: 'MEI', icon: MonitorCog },
  { title: 'Top Channels', icon: ChartColumn },
  { title: 'Comparative Benchmarking', icon: ScanSearch },
  { title: 'Quality lead Flow', icon: UserRound }
];

const attributionHighlights = [
  { title: 'Conversion Rates', icon: BadgeCheck },
  { title: 'Source Attribution', icon: UsersRound, active: true },
  { title: 'MEI', icon: MonitorCog },
  { title: 'Top Channels', icon: ChartColumn },
  { title: 'Comparative Benchmarking', icon: ScanSearch },
  { title: 'Quality lead Flow', icon: UserRound }
];

const Team = () => {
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
            A sales platform to super-<br />
            charge sales velocity and<br />
            enroll more
          </h1>

          <p className="hero-subheading">
            Focus on what matters most—conversions and productivity—with our simple-to-use yet powerful platform that sales teams love using!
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

      {/* Teams-efforts Section */}
      {/* FAQ Section */}
      <section className="crm-faq-section">
        <div className="crm-faq-container">
          <div className="crm-faq-intro-block">
            <h2 className="crm-faq-intro-title">Grow your Enrollments with Real-time Campaign Management!</h2>
            <p className="crm-faq-intro-paragraph">
              Marketing campaigns for all educational organizations is a crucial activity targeted for scaling the enrollments.
              Besides offline walk-ins and telephony, the current marketing ecosystem of educational organizations comprises
              numerous digital agencies and publishers who run marketing campaigns to help them build a large pool of prospects.
              Due to the lack of a campaign management system, educational organizations were not able to track the real-time
              performance of all their campaigns. And were putting their marketing efforts and investments into vain!
            </p>
            <p className="crm-faq-intro-paragraph">
              With Meritto's Campaign Manager, you can track, measure and optimize the performance of all your campaigns in
              real-time, maximizing your marketing ROI and enrolments. No more spray-and-pray approach! Run progressive,
              data-driven offline and online marketing campaigns and welcome complete transparency and accountability in your
              processes.
            </p>
          </div>
          <div className="crm-campaign-feature-block">
            <h2 className="crm-campaign-feature-title">
              Track, Measure, and Optimize
              <br />
              Marketing Campaigns for Enrollments
            </h2>
            <p className="crm-campaign-feature-copy">
              Optimize your campaigns in real-time by analyzing their performance. Allocate your marketing resources smartly to
              drive more winning opportunities and achieve your enrollment targets seamlessly.
            </p>
            <div className="crm-campaign-feature-grid">
              {campaignHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.title} className="crm-campaign-feature-card">
                    <span className="crm-campaign-feature-icon" aria-hidden="true">
                      <Icon size={34} strokeWidth={1.8} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="crm-campaign-performance-block">
            <h2 className="crm-campaign-performance-title">Monitor Campaign Performance in Real-Time</h2>
            <p className="crm-campaign-performance-copy">
              Keep a track of your campaign progress through real-time analytical insights. Identify the star performers and
              under performers among your lead generation sources, and reward or penalize them accordingly. Analyze, compare,
              and plan your marketing expenses using real-time campaign performance metrics instead of making assumption-based
              decisions.
            </p>
            <div className="crm-campaign-performance-image-wrap">
              <img
                src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/20-3-1.png"
                alt="Campaign performance dashboard"
                className="crm-campaign-performance-image"
                loading="lazy"
              />
            </div>
          </div>
          <div className="crm-dashboard-customize-block">
            <div className="crm-dashboard-tab-row">
              {dashboardHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`crm-dashboard-tab-item${item.active ? ' is-active' : ''}`}
                  >
                    <span className="crm-dashboard-tab-icon" aria-hidden="true">
                      <Icon size={28} strokeWidth={1.8} />
                    </span>
                    <span className="crm-dashboard-tab-label">{item.title}</span>
                  </div>
                );
              })}
            </div>
            <div className="crm-dashboard-customize-content">
              <div className="crm-dashboard-customize-image-wrap">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/06/Visualise-your-Campaign-Dashboard.png"
                  alt="Campaign dashboard customization view"
                  className="crm-dashboard-customize-image"
                  loading="lazy"
                />
              </div>
              <div className="crm-dashboard-customize-copy">
                <h2>Visualise your Campaign Dashboard, the way you want</h2>
                <p>
                  Customise and visualize the way your campaign sources appear. Freely group and label them to reflect your
                  campaign strategy and how your teams actually work. Bring clarity to attribution, structure to your
                  reporting, and unlock cleaner and more actionable insights, but without any dependency.
                </p>
              </div>
            </div>
          </div>
          <div className="crm-dashboard-detail-block">
            <div className="crm-dashboard-tab-row">
              {attributionHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`crm-dashboard-tab-item${item.active ? ' is-active' : ''}`}
                  >
                    <span className="crm-dashboard-tab-icon" aria-hidden="true">
                      <Icon size={28} strokeWidth={1.8} />
                    </span>
                    <span className="crm-dashboard-tab-label">{item.title}</span>
                  </div>
                );
              })}
            </div>
            <div className="crm-dashboard-detail-content">
              <div className="crm-dashboard-detail-copy">
                <p>
                  Get a bird&apos;s eye view of all your marketing campaigns across platforms and track their performance
                  through real-time analytical insights. Identify the star-performing channels and campaigns, track the exact
                  number of total and verified leads captured. Analyze, compare, and plan your marketing expenses using
                  real-time campaign performance metrics instead of making assumption-based decisions. What&apos;s more? You
                  can also track how many of the verified leads have completed their application and taken the enrollment.
                </p>
              </div>
              <div className="crm-dashboard-detail-image-wrap">
                <img
                  src="https://www.meritto.com/wp-content/uploads/2022/10/Real-time-Performance-Tracking.1.png"
                  alt="Source attribution dashboard chart"
                  className="crm-dashboard-detail-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div className="crm-attribution-multilevel-block">
            <div className="crm-attribution-multilevel-image-wrap">
              <img
                src="https://www.meritto.com/wp-content/uploads/2022/09/Zero-Lead-Duplicity.png"
                alt="Zero lead duplicity dashboard"
                className="crm-attribution-multilevel-image"
                loading="lazy"
              />
            </div>
            <div className="crm-attribution-multilevel-copy">
              <h2>Eliminate Lead Duplication with Multilevel Source Attribution</h2>
              <p>
                The industry-first, non-editable feature of Meritto enables you to track sources of recurring leads at
                multiple levels without needing to store your lead multiple times. Eliminate lead duplication completely as
                the CRM captures instances of inquiries/ leads up to 3 sources- primary, secondary and tertiary source
                attribution. Accurate source attribution enables you to track the primary touch point of the lead/ inquiry,
                identify its channel, and optimize your campaigns. That&apos;s not all! Allocate leads/ inquiries correctly
                and enhance your conversion strategy with greater clarity.
              </p>
            </div>
          </div>
          <div className="crm-mei-block">
            <div className="crm-mei-copy">
              <h2>Ensure Quality Lead Flow with Mutually Exclusive Impact (MEI)</h2>
              <p>
                Mutually Exclusive Impact (MEI) enables you to identify the primary touch point of lead/ inquiry as the CRM
                categorizes them into Primary, Secondary and Tertiary. This empowers you to track the star-performing
                channel capturing maximum leads/ inquiries as Primary and know how many of them have submitted an application
                form, made the requisite payment, and taken the enrollment. Get absolute transparency, accountability, and
                merit-based attribution of your publishers and measure their performance with unique MEI number and
                percentage.
              </p>
            </div>
            <div className="crm-mei-image-wrap">
              <img
                src="https://www.meritto.com/wp-content/uploads/2022/10/MEI-1-1.png"
                alt="Mutually Exclusive Impact dashboard"
                className="crm-mei-image"
                loading="lazy"
              />
            </div>
          </div>
          <div className="crm-top-channels-block">
            <div className="crm-top-channels-image-wrap">
              <img
                src="https://www.meritto.com/wp-content/uploads/2022/10/Top-Performing-Source-1-1-1.png"
                alt="Source-wise applications chart"
                className="crm-top-channels-image"
                loading="lazy"
              />
            </div>
            <div className="crm-top-channels-copy">
              <h2>Optimize Top Performing Source Channels</h2>
              <p>
                Get real-time access to Advanced Marketing Analytics to identify the performance of your traffic channels and
                quality lead-generating sources. Drill down with Property-wise Tracking for each lead source to know the
                performance of individual campaigns. Customize marketing/ <a href="/">remarketing campaigns</a> to maximize
                engagement and grow your conversions.
              </p>
            </div>
          </div>
          <div className="crm-benchmark-publishers-block">
            <div className="crm-benchmark-publishers-copy">
              <h2>Benchmark and Compare Performances of Publishers</h2>
              <p>
                Empower Publishers with a dedicated Publisher Panel to track the generated leads in real-time and increase
                the quality lead flow. The powerful dashboard allows them to track the Primary, Secondary, and Tertiary
                instances of all leads/ inquiries, ensuring lead data masking for utmost level of privacy for you and
                highest level transparency for them. They can also view their MEI number, percentage, and numerous other
                metrics to continually optimize their performance. Bring in accountability for their marketing efforts!
              </p>
              <a href="/" className="crm-benchmark-publishers-link">
                Read More <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
            <div className="crm-benchmark-publishers-image-wrap">
              <img
                src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Benchmark-and-Compare-1-1-1.png"
                alt="Benchmark and compare publishers dashboard"
                className="crm-benchmark-publishers-image"
                loading="lazy"
              />
            </div>
          </div>
          <div className="crm-publisher-apis-block">
            <div className="crm-publisher-apis-image-wrap">
              <img
                src="https://www.meritto.com/wp-content/uploads/2021/06/2021-06-04.gif"
                alt="Auto improve quality of leads from publisher APIs"
                className="crm-publisher-apis-image"
                loading="lazy"
              />
            </div>
            <div className="crm-publisher-apis-copy">
              <h2>Auto Improve Quality of Leads from Publisher APIs</h2>
              <p>
                Customize Dynamic Lead Flow algorithm ensuring a minimum verification condition for the leads as a benchmark,
                improving the quality of leads you receive through API with Dynamic Lead Flow algorithm. Measure the
                performance of your publishers in real-time and set. Once done, sit back and witness the quality of your
                leads improve on a daily basis. Based on a runtime report, the platform dynamically rewards or penalizes
                your publishers with the number of leads they can share, making it lighter for your pocket! Moreover, you
                can build unique conditional workflows for Dynamic Lead Verification based on course, class, city, and
                other parameters.
              </p>
            </div>
          </div>
          <div className="crm-campaign-comparison-block">
            <img
              src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Campaign-Comparison-1-1-1.png"
              alt="Campaign comparison table"
              className="crm-campaign-comparison-image"
              loading="lazy"
            />
          </div>
          <h2>Campaign Management FAQs</h2>

          <div className="crm-faq-list">
            {[
              "What role does AI play in Meritto's Campaign Management System?",
              'How does AI ensure that campaigns are data-driven and not based on assumptions?',
              "What is Meritto's Campaign Manager?",
              'Can I track my offline admission marketing campaigns as well?',
              'How can I track the ROI of my admission marketing campaigns across different education portals?',
              'How do I empower my Digital Agencies/Publishers to generate better ROI and deliver better?'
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
            <h2>Ready to get started?</h2>
            <p>Let us walk you through our product and what you can achieve with it.</p>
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
