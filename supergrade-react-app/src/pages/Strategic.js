import React from 'react';
import './Strategic.css';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowIcon } from '../components/Icons';
import {
  Lock,
  MessageCircle
} from 'lucide-react';


const faqQuestions = [
  'How does AI improve remarketing efforts in Meritto’s platform?',
  'Can AI help me target the right prospects for remarketing campaigns?'
];

const Team = () => {
  return (
    <div className="crm-sales-page">
      <Header />
      {/* Teams-efforts Section */}
      {/* FAQ Section */}
      <section className="crm-faq-section">
        <div className="crm-faq-container">
          <div className="crm-dashboard-customize-block">
            <div className="crm-remarketing-hero">
              <div className="crm-remarketing-copy">
                <div className="crm-remarketing-breadcrumb">
                  <span>Education Crm</span>
                  <span>&raquo;</span>
                  <span>Admission Remarketing Tools Integration</span>
                </div>
                <h2>
                  Ensure no missed opportunity
                  <br />
                  with 360° Remarketing
                  <br />
                  Campaigns
                </h2>
                <p>
                  A 360° targeted approach to make the most of your Real-Time Custom Audiences on Facebook and Google and
                  optimize your marketing campaign ROI.
                </p>
                <button type="button" className="crm-remarketing-cta">
                  Schedule a Demo
                  <span aria-hidden="true">&rsaquo;</span>
                </button>
              </div>
              <div className="crm-remarketing-visual" aria-hidden="true">
                <article className="crm-remarketing-card crm-remarketing-facebook">
                  <div className="crm-remarketing-topbar">
                    <span className="crm-remarketing-logo">f</span>
                    <span className="crm-remarketing-search">Search</span>
                    <span className="crm-remarketing-avatar" />
                  </div>
                  <div className="crm-remarketing-body">
                    <div className="crm-remarketing-sidebar">
                      <span className="crm-remarketing-mini-avatar" />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="crm-remarketing-content">
                      <div className="crm-remarketing-title-row">
                        <span className="crm-remarketing-dot" />
                        <strong>Excel Online Courses</strong>
                      </div>
                      <div className="crm-remarketing-post">
                        <div className="crm-remarketing-lines">
                          <strong>Complete your crash course fee payment today!</strong>
                          <span />
                          <span />
                          <span className="short" />
                        </div>
                        <div className="crm-remarketing-figure" />
                      </div>
                    </div>
                  </div>
                </article>
                <article className="crm-remarketing-card crm-remarketing-google">
                  <div className="crm-remarketing-googlebar">
                    <span className="crm-remarketing-google-logo">Google</span>
                    <span className="crm-remarketing-search">Search</span>
                    <span className="crm-remarketing-avatar" />
                  </div>
                  <div className="crm-remarketing-googlebody">
                    <div className="crm-remarketing-adline">
                      <strong>Ad</strong>
                      <span>https://www.demouniversity.com/</span>
                    </div>
                    <p className="crm-remarketing-adtitle">MBA Human Resource: Complete your application today!</p>
                    <div className="crm-remarketing-lines google">
                      <span />
                      <span />
                      <span />
                      <span className="short" />
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="crm-conversions-intro">
              <span className="crm-conversions-badge">Grow your Conversions</span>
              <h2>Engage more, Convert more with the Power of Strategic Remarketing!</h2>
              <p>
                Educational organizations do not tailor their segments and continue to run remarketing campaigns targeting
                the same set of audiences post an enrollment cycle, resulting in non-personalized nurturing for the
                potential prospects and a poor customer experience. This takes a toll on your marketing budget and
                increases your drop-off rate.
              </p>
              <p>
                Built in remarketing connectors in the <a href="/">Meritto&apos;s Education CRM</a> enables you to stay a
                step ahead with strategic remarketing as it automatically tailors your target audience segments as per the
                prospect&apos;s stage in the enrollment journey, no more manual intervention!
              </p>
              <p>
                With the real-time update of the leads/inquiries stage in the audience segments, you can optimize
                personalize nurturing and bolster their decision of joining your educational organization. Set up recurring
                data push for the target audience and run your remarketing campaigns on auto-pilot.
              </p>
            </div>
            <div className="crm-dashboard-customize-content">
              <div className="crm-dashboard-customize-image-wrap">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/26-3-1.png"
                  alt="Campaign dashboard customization view"
                  className="crm-dashboard-customize-image"
                  loading="lazy"
                />
              </div>
              <div className="crm-dashboard-customize-copy">
                <p>
                  <span className="crm-dashboard-customize-title">Google Ads Custom Targeting</span>
                  With pre-integrated Google Custom Audiences Plugin, create Custom Audience Lists directly from the Lead or
                  Application Manager with advanced filters at your disposal. Strategize your remarketing campaigns and hit
                  the bull&apos;s eye by making your target audience take the right action. What&apos;s more? Create a schedule so
                  that the system directly pushes these details without any manual intervention.
                </p>
              </div>
            </div>
            <div className="crm-facebook-custom-targeting-block">
              <div className="crm-facebook-custom-targeting-image-wrap">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/27-3-1.png"
                  alt="Facebook Ads audience targeting panel"
                  className="crm-facebook-custom-targeting-image"
                  loading="lazy"
                />
              </div>
              <div className="crm-facebook-custom-targeting-copy">
                <h2>Facebook Ads Custom Targeting</h2>
                <p>
                  What&apos;s important for a successful Facebook Ads campaign is that you know who your audiences are, and
                  with the Meritto&apos;s unified platform you could directly have strategic remarketing for those who you know
                  are potentially interested in your institute. Connect your Facebook Ad Account with Meritto and create
                  real-time Facebook Audiences directly from the platform.
                </p>
                <p>
                  The system automatically updates the segments as per the stage change in the leads, enabling you to run
                  target remarketing campaigns and provide a personalized experience to your prospects. You can create
                  several categories of students like Form Started, Form Complete but Payment Pending, Form Not Started,
                  Cart Abandoned etc.
                </p>
              </div>
            </div>
            <div className="crm-recurring-audience-block">
              <div className="crm-recurring-audience-copy">
                <h2>Automated Recurring Audience Push</h2>
                <p>
                  Set up a recurring data push to Facebook or Google Audiences and forget having to sync data ever again!
                  The system automatically fetches the target list of prospects based on your set filters and feeds them to
                  your Remarketing Audiences.
                </p>
              </div>
              <div className="crm-recurring-audience-image-wrap">
                <img
                  src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/28-2-1.png"
                  alt="Recurring audience push scheduling panel"
                  className="crm-recurring-audience-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="crm-multiple-facebook-block">
              <div className="crm-multiple-facebook-image-wrap">
                <img
                  src="https://www.meritto.com/wp-content/uploads/2022/09/Multiple-Facebook-Account-1.png"
                  alt="Multiple Facebook accounts remarketing view"
                  className="crm-multiple-facebook-image"
                  loading="lazy"
                />
              </div>
              <div className="crm-multiple-facebook-copy">
                <h2>Use Multiple Facebook Accounts</h2>
                <p>
                  Boost your conversions from strategic remarketing as you get to integrate multiple Facebook accounts with
                  Meritto&apos;s purpose-built CRM and run target campaigns. Get your Custom Audience updated automatically
                  either as recurring or real-time data push and maximize your marketing ROI.
                </p>
              </div>
            </div>
            <div className="crm-inline-faq-block">
              <h2>Campaign Management FAQs</h2>
              <div className="crm-inline-faq-list">
                {faqQuestions.map((question) => (
                  <button key={`inline-${question}`} type="button" className="crm-inline-faq-item">
                    <span className="crm-inline-faq-item-left">
                      <span className="crm-inline-faq-check">&#10003;</span>
                      <span>{question}</span>
                    </span>
                    <span className="crm-inline-faq-plus">+</span>
                  </button>
                ))}
              </div>
              <div className="crm-inline-faq-footer">
                <span>Still Have questions?</span>
                <a href="/" className="crm-inline-faq-email-btn">
                  Email Us <span>&rsaquo;</span>
                </a>
              </div>
            </div>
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


