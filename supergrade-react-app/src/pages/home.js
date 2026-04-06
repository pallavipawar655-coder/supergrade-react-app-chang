import React, { useEffect, useState } from 'react';
import '../App.css';
import './Home.css';
import supergradLogo from '../assets/supergrad-logo.svg';
import googlePlayIcon from '../assets/google-play-1.png';
import iosIcon from '../assets/ios.png';
import {
  ArrowIcon,
  ChatIcon,
  CloseIcon,
  HeartIcon
} from '../components/Icons';
import { FaLinkedinIn, FaXTwitter, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BRAND_LOGO = supergradLogo;

// NAV_MENUS moved to src/constants/navigation.js

const PRODUCTS = [
  {
    id: 'enrollment',
    tab: 'Enrollment Cloud',
    title: 'Enrollment Cloud',
    image: 'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/new-enrollment.webp',
    description:
      'Drive faster application enrollments with built-in efficiency tools. Track and manage student applications seamlessly from start to finish.',
    link: '/Enrollment'
  },
  {
    id: 'crm',
    tab: 'Education CRM',
    title: 'Education CRM',
    image: 'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/education-crm.webp',
    description:
      'Manage and nurture student leads more effectively with a robust CRM tailored for educational institutions.',
    link: '/EduCRM'
  },
  {
    id: 'application',
    tab: 'Application Platform',
    title: 'Application Platform',
    image: 'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/application-platform.webp',
    description:
      'Accelerate your application-to-enrollment rate with advanced custom forms and streamlined post-application management.',
    link: '/Application-Platform'
  },
  {
    id: 'payments',
    tab: 'Education Payment Cloud',
    title: 'Education Payment Cloud',
    image: 'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/education-payment-cloud.webp',
    description:
      'Make fee collection easier, faster, and more secure. Automate reminders, split payments, and configure late fees effortlessly.',
    link: 'https://www.Supergrad.com/collexo/'
  },
  {
    id: 'engagement',
    tab: 'Modern Engagement Suite',
    title: 'Modern Engagement Suite',
    image: 'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/modern-engagement-suite.webp',
    description:
      'From WhatsApp live chat to AI-driven chatbots, keep students engaged across every touchpoint in their journey.',
    link: 'https://www.Supergrad.com/modern-engagement-suite/'
  },
  {
    id: 'mio',
    tab: 'Mio AI',
    title: 'Mio AI',
    image: 'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/newmio.webp',
    description:
      'Harness AI to personalize student experiences, automate workflows, and gain powerful insights for decision making.',
    link: 'https://www.getmio.ai/'
  }
];


const TRUSTED_LOGOS = [
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/Coursera.png',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/srm-logo.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/aadha.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/mit.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/11/gmac-by-namt-logo.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/VMC-Classes.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2022/07/XLRI.png',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/02/physics-wallah.png',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/09/Asia-Pacific-University-APU.png',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/bits.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/orchid.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/dibber.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/iimb.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/09/American-University-in-th-Emirates.png',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/kalinga-institue.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/ashoka-university.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/lpu.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/SPJIMR.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/mid.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/imi.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/shiv-nadar.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/sliit-uni.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/plaksha.jpg',
  'https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/woxsen.jpg'
];

const INDUSTRIES = [
  {
    title: 'Higher Education',
    description: 'Unify admissions, programs, and campuses on a single platform'
  },
  {
    title: 'Ed-Tech',
    description: 'Drive acquisition, retention, and upsell through a unified platform'
  },
  {
    title: 'Coaching & Training',
    description: 'Boost walk-ins, track counselors, and fill batches precisely'
  },
  {
    title: 'K-12 Schools',
    description: 'Streamline admissions, parent engagement, and fee processes'
  },
  {
    title: 'Pre/Playschools',
    description: 'Simplify early admissions, parent updates, and fee collection'
  },
  {
    title: 'Training & Skilling Centres',
    description: 'Scale admissions while delivering employable student outcomes'
  },
  {
    title: 'Online Degree & Certification Programs',
    description: 'Enable always-on admissions with DEB-compliant digital workflows'
  },
  {
    title: 'Study Abroad Consultants',
    description: 'Track students from enquiry to visa across global partners'
  },
  {
    title: 'University Channel Partners',
    description: 'Manage your university pipelines with clear revenue visibility'
  }
];

const TESTIMONIALS = [
  {
    quote:
      'You name a feature, Supergrad has it. Their project and support teams have consistently delivered in critical admission periods.',
    author: 'Prof. Chetan Goyal',
    role: 'Admissions Leader'
  },
  {
    quote:
      'Moving to Supergrad CRM has transformed our operations. It is built for admissions workflows, not retrofitted from generic CRM models.',
    author: 'Ali Ezaldeen',
    role: 'VP Enrollment'
  },
  {
    quote:
      'Supergrad helped us structure and standardize processes, reducing operational load and improving closure consistency.',
    author: 'Abhay Chebbi',
    role: 'Head Admissions'
  },
  {
    quote:
      'The platform is intuitive and reliable. We now handle higher application volume without increasing team size.',
    author: 'Mohammed Zaheer',
    role: 'Director Operations'
  }
];

const FAQS = [
  {
    q: 'What is an Enrollment Cloud?',
    a: 'Enrollment Cloud is a purpose-built platform for educational organizations to manage the full journey from enquiry to enrollment with automation and analytics.'
  },
  {
    q: 'Is Supergrad suitable for both online and offline admissions?',
    a: 'Yes. It supports omnichannel admissions including website leads, walk-ins, call center leads, campaign sources, and referral channels.'
  },
  {
    q: 'Can we integrate Supergrad with existing systems?',
    a: 'Yes. Most teams integrate telephony, communication tools, payment gateways, and internal systems through APIs and connectors.'
  },
  {
    q: 'Does the platform support payment tracking?',
    a: 'Yes. Payment workflows include collection tracking, reminders, reconciliation, and reporting for finance and admissions teams.'
  }
];


export default function Home() {
  const [activeProduct, setActiveProduct] = useState(PRODUCTS[0].id);
  const [industryIndex, setIndustryIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const selectedProduct = PRODUCTS.find((product) => product.id === activeProduct) || PRODUCTS[0];

  return (
    <div className="home-root">
      <Header />

      <main className="hero">
        <div className="hero-inner">
          <h1 className="hero-title">Attract, Engage, and Enroll Students with a Unified AI-powered Platform</h1>
          <p className="hero-sub">
            Supergrad unifies enquiry-to-enrollment journey, helping institutions grow enrollments, optimize
            marketing spends, and deliver seamless student experiences. Trusted globally, purpose built for
            scale and control.
          </p>
          <div className="hero-actions">
            <Link to="/DemoForm" className="btn-secondary">
              Schedule a Demo
            </Link>
            <Link to="/GetaCallBack" className="btn-success">
              Get a Callback
            </Link>
          </div>
        </div>
      </main>

      <section className="products-section">
        <div className="tabs-inner">
          {PRODUCTS.map((product) => (
            <button
              key={product.id}
              className={`tab ${activeProduct === product.id ? 'active' : ''}`}
              onClick={() => setActiveProduct(product.id)}
              type="button"
            >
              {product.tab}
            </button>
          ))}
        </div>

        <article className="active-product-card">
          {selectedProduct.link && selectedProduct.link.startsWith('/') ? (
            <Link to={selectedProduct.link}>
              <img src={selectedProduct.image} alt={selectedProduct.title} className="card-media-img" />
            </Link>
          ) : selectedProduct.link ? (
            <a href={selectedProduct.link} target="_blank" rel="noopener noreferrer">
              <img src={selectedProduct.image} alt={selectedProduct.title} className="card-media-img" />
            </a>
          ) : (
            <img src={selectedProduct.image} alt={selectedProduct.title} className="card-media-img" />
          )}

          <div>
            <h3>{selectedProduct.title}</h3>
            <p>{selectedProduct.description}</p>

            {selectedProduct.link && selectedProduct.link.startsWith('/') ? (
              <Link to={selectedProduct.link} className="product-link">
                Explore Product <ArrowIcon color="#1556d6" />
              </Link>
            ) : selectedProduct.link ? (
              <a href={selectedProduct.link} target="_blank" rel="noopener noreferrer" className="product-link">
                Explore Product <ArrowIcon color="#1556d6" />
              </a>
            ) : (
              <button type="button" className="product-link">
                Explore Product <ArrowIcon color="#1556d6" />
              </button>
            )}
          </div>
        </article>
      </section>

      <section className="teams-section">
        <div className="teams-inner">
          <h2 className="section-title">Built for how real teams work, not how software is sold</h2>
          <div className="teams-grid">
            <article className="team-card">
              <div className="team-icon blue">
                <svg className="" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="3" y="7" width="18" height="11" rx="2" stroke="#2b7def" strokeWidth="1.6" fill="none"></rect>
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
                </svg>
              </div>
              <h3>Sales Team</h3>
              <p>Drive leads to closure and at scale with powerful sales management, performance reporting, and notifications.</p>
              <Link to="/Team" className="team-link">
                Learn More
              </Link>
              <svg className="" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 12h12" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M13 5l7 7-7 7" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>

            </article>
            <article className="team-card">
              <div className="team-icon yellow">
                <svg className="" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M3 11v2l6 1V10L3 11z" stroke="#ffb020" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M9 7l9-4v14L9 17" stroke="#ffb020" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <h3>Marketing Teams</h3>
              <p>Attract right students, run inbound marketing campaigns at scale and contextually nurture leads down the funnel.</p>
              <Link to="/MarketingTeam" className="team-link">
                Learn More
              </Link>
              <svg className="" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 12h12" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M13 5l7 7-7 7" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>

            </article>
            <article className="team-card">
              <div className="team-icon red">
                <svg className="" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M16 11a4 4 0 1 0-8 0" stroke="#ef4444" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M2 20a6 6 0 0 1 12 0" stroke="#ef4444" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <h3>Admissions Teams</h3>
              <p>Streamline and manage all parts and process of applications while delivering great student &amp; parent experiences.</p>
              <Link to="/Education-Team" className="team-link">
                Learn More
              </Link>
              <svg className="" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 12h12" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M13 5l7 7-7 7" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>

            </article>
            <article className="team-card">
              <div className="team-icon green">
                <svg className="" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="2" y="6" width="20" height="12" rx="2" stroke="#19a974" strokeWidth="1.6" fill="none"></rect>
                  <path d="M12 9v6" stroke="#19a974" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                  <circle cx="12" cy="12" r="2" stroke="#19a974" strokeWidth="1.2" fill="none"></circle>
                </svg>
              </div>
              <h3>Finance Teams</h3>
              <p>Make fee collection easier, faster, and more secure with automations, fee forecasting, finance dashboards, and run-time settlement reports.</p>
              <Link to="/Finance-Team" className="team-link">
                Learn More
              </Link>
              <svg className="" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 12h12" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M13 5l7 7-7 7" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>

            </article>
            <article className="team-card">
              <div className="team-icon indigo">
                <svg className="" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="12" rx="2" stroke="#2b6be6" strokeWidth="1.6" fill="none"></rect>
                  <path d="M8 20h8" stroke="#2b6be6" strokeWidth="1.6" strokeLinecap="round"></path>
                </svg>
              </div>
              <h3>IT Teams</h3>
              <p>Streamline processes and gain control over data and technology while making migration simple and efficient.</p>
              <Link to="/ITTeam" className="team-link">
                Learn More
              </Link>
              <svg className="" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 12h12" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M13 5l7 7-7 7" stroke="#2b7def" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>

            </article>
          </div>
        </div>
      </section>

      {/* Inserted: Meritto Secure */}
      <section className="spaces meritto-secure">
        <div className="container">
          <div className="row text-center justify-content-center">
            <div className="col-lg-11 col-12">
              <div className="security-blk">
                <div className="secure-icon">
                  <img
                    decoding="async"
                    className="lazyloaded"
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/shield-scaled-1.png"
                    data-src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/shield-scaled-1.png"
                    alt="Secure shield"
                    loading="lazy"
                  />
                </div>
                <h2 className="h2-title-new mb-1">Meritto Secure</h2>
                <p className="mb-4">Our built-in promise of Privacy, Security, and Confidentiality</p>

                <Link to="/Security" className="main-action btn btn-action-btn main-outline-btn">
                  Read Data Protection
                </Link>
              </div>

              <div className="security-blk-icon">
                <div className="icon-container">
                  <img
                    decoding="async"
                    className="img-fluid lazyloaded"
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/21972-312_SOC_NonCPA.png"
                    data-src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/21972-312_SOC_NonCPA.png"
                    alt="soc_noncpa"
                    loading="lazy"
                  />
                </div>
                <div className="icon-container">
                  <img
                    decoding="async"
                    className="img-fluid lazyloaded"
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/05/ISO90001.png"
                    data-src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/05/ISO90001.png"
                    alt="iso2700"
                    loading="lazy"
                  />
                </div>
                <div className="icon-container">
                  <img
                    decoding="async"
                    className="img-fluid lazyloaded"
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/GDPR_logo.png"
                    data-src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/GDPR_logo.png"
                    alt="gdpr_logo"
                    loading="lazy"
                  />
                </div>
                <div className="icon-container">
                  <img
                    decoding="async"
                    className="img-fluid lazyloaded"
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/ISO2700.png"
                    data-src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/ISO2700.png"
                    alt="iso90001"
                    loading="lazy"
                  />
                </div>
                <div className="icon-container">
                  <img
                    decoding="async"
                    className="img-fluid lazyloaded"
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/05/DPDP.png"
                    data-src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/05/DPDP.png"
                    alt="dpdp"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="integrations-section">
        <div className="integrations-inner">
          <div className="integrations-left">
            <h2 className="integrations-title">
              Connect Supergrad with<br />apps and integrations<br />you use
            </h2>
            <p className="integrations-sub">
              Expand the possibilities of what can be<br />achieved.
            </p>
            <Link to="/integrations" className="btn-mio" style={{ marginTop: '10px' }}>
              See all Integrations <ArrowIcon color="#fff" />
            </Link>

            <div className="integrations-scroller-window">
              <div className="integrations-track">
                {/* 1st set */}
                <span className="scroll-item item-1">Lead Generation Websites</span>
                <span className="scroll-item item-2">Cloud Telephony Solution</span>
                <span className="scroll-item item-3">Exam Platforms</span>
                <span className="scroll-item item-4">Email Connector</span>
                <span className="scroll-item item-5">ERP/SIS Connectors</span>
                <span className="scroll-item item-6">Payment Gateway Plugin</span>
                {/* 2nd set for infinite loop */}
                <span className="scroll-item item-1">Lead Generation Websites</span>
                <span className="scroll-item item-2">Cloud Telephony Solution</span>
                <span className="scroll-item item-3">Exam Platforms</span>
                <span className="scroll-item item-4">Email Connector</span>
                <span className="scroll-item item-5">ERP/SIS Connectors</span>
                <span className="scroll-item item-6">Payment Gateway Plugin</span>
              </div>
            </div>
          </div>

          <div className="integrations-right">
            <div className="orbit-system">

              {/* Outer Orbit */}
              <div className="orbit orbit-3">
                <div className="orbit-item item-aadhaar">
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Aadhaar_Logo.svg/512px-Aadhaar_Logo.svg.png" alt="Aadhaar" />
                </div>
                <div className="orbit-item item-cashfree">
                  <img src="https://logo.clearbit.com/cashfree.com" alt="Cashfree Payments" />
                </div>
                <div className="orbit-item item-messenger">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Facebook_Messenger_logo_2020.svg/512px-Facebook_Messenger_logo_2020.svg.png" alt="Messenger" />
                </div>
                <div className="orbit-item item-dynamics">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Microsoft_Dynamics_365_logo.svg/512px-Microsoft_Dynamics_365_logo.svg.png" alt="Microsoft Dynamics 365" />
                </div>
                <div className="orbit-item item-sap">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/SAP_2011_logo.svg/512px-SAP_2011_logo.svg.png" alt="SAP" />
                </div>
                <div className="orbit-item item-teams">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg/512px-Microsoft_Office_Teams_%282018%E2%80%93present%29.svg.png" alt="Teams" />
                </div>
              </div>

              {/* Middle Orbit */}
              <div className="orbit orbit-2">
                <div className="orbit-item item-salesforce">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/512px-Salesforce.com_logo.svg.png" alt="Salesforce" />
                </div>
                <div className="orbit-item item-tcs">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Tata_Consultancy_Services_Logo.svg/512px-Tata_Consultancy_Services_Logo.svg.png" alt="TCS iON" />
                </div>
              </div>

              {/* Inner Orbit */}
              <div className="orbit orbit-1">
                <div className="orbit-item item-whatsapp">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/512px-WhatsApp.svg.png" alt="WhatsApp" />
                </div>
                <div className="orbit-item item-meet">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Google_Meet_icon_%282020%29.svg/512px-Google_Meet_icon_%282020%29.svg.png" alt="Google Meet" />
                </div>
              </div>

              {/* Center Core Logo */}
              <div className="orbit-core">
                <svg width="48" height="48" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 10 A 10 10 0 0 0 18 30 Z" fill="#e2574c" />
                  <path d="M22 10 A 10 10 0 0 1 22 30 V 10 Z" fill="#3b74db" />
                  <circle cx="20" cy="33" r="3" fill="#1ea672" />
                </svg>
              </div>

            </div>
          </div>
        </div>
      </section>


      <section className="academy-section">
        <div className="academy-inner">
          <div className="academy-header">
            <h2 className="academy-title">Academy</h2>
            <div className="academy-by-brand">
              <span>by</span>
              {/* Supergrad logo */}
              <svg width="60" height="15" viewBox="0 0 100 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5 A 7 7 0 0 0 12 20 Z" fill="#e2574c" />
                <path d="M14 5 A 7 7 0 0 1 14 20 V 5 Z" fill="#3c7bf6" />
                <circle cx="13" cy="22" r="2" fill="#1ea672" />
                <text x="28" y="18" fill="#141414" fontSize="16" fontWeight="bold" fontFamily="Arial">Supergrad</text>
              </svg>
            </div>
            <p className="academy-desc">
              From fresh webinars and certifications to high-impact insights and conversations,<br />
              #AcademyBySupergrad brings everything you need this fall to learn, lead, and scale smarter across<br />
              the enrollment funnel.
            </p>
          </div>

          <div className="academy-cards">
            {/* Card 1: insights */}
            <div className="academy-card">
              <div className="ac-logo-text" style={{ fontSize: '26px' }}>insights</div>
              <div className="ac-by">by <span className="ac-Supergrad-text">Supergrad</span></div>
            </div>

            {/* Card 2: illuminate */}
            <div className="academy-card">
              <div className="ac-logo-text" style={{ fontSize: '26px' }}>illuminate</div>
              <div className="ac-by">by <span className="ac-Supergrad-text">Supergrad</span></div>
            </div>

            {/* Card 3: evolve */}
            <div className="academy-card">
              <div className="ac-logo-text" style={{ fontSize: '26px', display: 'flex', alignItems: 'center' }}>
                e<span style={{ color: '#1ea672' }}>v</span>o<span style={{ color: '#e2574c' }}>l</span>ve
              </div>
              <div className="ac-by">by <span className="ac-Supergrad-text">Supergrad</span></div>
            </div>

            {/* Card 4: enrollymics */}
            <div className="academy-card">
              <div className="ac-badge">
                <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
                  <path d="M5 0H35V40L20 50L5 40V0Z" fill="#1d3557" />
                  <path d="M0 25H40V30H0V25Z" fill="#3c7bf6" />
                  <text x="20" y="22" fill="#fff" fontSize="7" fontWeight="bold" textAnchor="middle">enrollymics</text>
                </svg>
              </div>
            </div>

            {/* Card 5: the education circuit */}
            <div className="academy-card">
              <div className="ac-logo-stacked" style={{ color: '#1d3557' }}>
                <div style={{ fontSize: '10px', fontWeight: 800 }}>THE</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>EDUCATION</div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#e2574c', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  CIRCUIT
                  <svg width="10" height="14" viewBox="0 0 24 24" fill="#3c7bf6"><path d="M12 2C9 2 7 4 7 7V10C7 13 9 15 12 15C15 15 17 13 17 10V7C17 4 15 2 12 2ZM11 17V22H13V17C12.7 17 12.3 17 12 17C11.7 17 11.3 17 11 17Z" /></svg>
                </div>
              </div>
              <div className="ac-by mt-1">by <span className="ac-Supergrad-text">Supergrad</span></div>
            </div>

            {/* Card 6: tool box */}
            <div className="academy-card">
              <div className="ac-logo-stacked" style={{ flexDirection: 'row', gap: '6px', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', fontWeight: 800, color: '#1d3557' }}>TOOL</span>
                <span style={{ fontSize: '20px', fontWeight: 800, color: '#e2574c' }}>B<svg width="16" height="16" viewBox="0 0 24 24" fill="#1d3557" style={{ verticalAlign: 'text-bottom' }}><path d="M19.1 12.9... (SVG gear path omitted for simplicity, using a circle instead)" /><circle cx="12" cy="12" r="8" fill="#1d3557" /><circle cx="12" cy="12" r="3" fill="#fff" /></svg>X</span>
              </div>
              <div className="ac-by mt-1">by <span className="ac-Supergrad-text">Supergrad</span></div>
            </div>
          </div>

          <div className="academy-action">
            <Link to="/AcademyReactComponent" className="btn-mio">
              See more about Academy <ArrowIcon color="#fff" />
            </Link>
          </div>
        </div>
      </section>


      <section className="trusted-section">
        <div className="trusted-head">
          <hr className="trusted-line" />
          <h2 className="trusted-title">
            Trusted and <HeartIcon /> by over 1000 educational organizations globally
          </h2>
          <hr className="trusted-line" />
        </div>
        <div className="trusted-logos">
          {TRUSTED_LOGOS.map((logo) => (
            <div className="trusted-logo" key={logo}>
              <img src={logo} alt="Trusted partner logo" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="grow-section">
        <div className="grow-left">
          <h2 className="grow-main">Grow. Exponentially.</h2>
          <p className="grow-sub">The Operating System for Student Enrollments</p>
          <img
            src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/grow-exponently.png"
            alt="Grow Exponentially"
          />
        </div>

        <div className="grow-right">
          <div className="industry-list">
            {INDUSTRIES.map((industry, index) => (
              <button
                key={industry.title}
                className={`industry-tab ${industryIndex === index ? 'active' : ''}`}
                onClick={() => setIndustryIndex(index)}
              >
                {industry.title}
              </button>
            ))}
          </div>
          <article className="industry-detail">
            <h3>{INDUSTRIES[industryIndex].title}</h3>
            <p>{INDUSTRIES[industryIndex].description}</p>
            <button type="button" className="product-link">
              View Industry Solutions <ArrowIcon color="#1556d6" />
            </button>
          </article>
        </div>
      </section>

      <section className="mio-section">
        <img
          src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/mio.png"
          alt="Mio"
          className="mio-mascot"
        />
        <h2 className="section-title">Meet Mio, the purpose-built Agentic AI suite for education</h2>
        <p className="mio-desc">
          The AI front line your institution needs. Mio AI agents work as digital teammates that engages
          students, accelerates enrollments, and frees your teams to do more of what matters.
        </p>
        <Link to="/mio" className="btn-secondary">
          See more about Mio AI
        </Link>
        <img
          src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/11/meritto.gif"
          alt="Mio animation"
          className="mio-banner"
        />
      </section>

      <section className="testimonials-section">
        <h2 className="section-title">Success stories from enrollment teams</h2>
        <article className="testimonial-card">
          <p>{TESTIMONIALS[testimonialIndex].quote}</p>
          <div className="testimonial-meta">
            <strong>{TESTIMONIALS[testimonialIndex].author}</strong>
            <span>{TESTIMONIALS[testimonialIndex].role}</span>
          </div>
        </article>
        <div className="testimonial-controls">
          {TESTIMONIALS.map((item, index) => (
            <button
              key={item.author}
              className={`dot ${testimonialIndex === index ? 'active' : ''}`}
              onClick={() => setTestimonialIndex(index)}
              aria-label={`Show testimonial ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {FAQS.map((faq, index) => (
            <article className="faq-item" key={faq.q}>
              <button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                {faq.q}
              </button>
              {openFaq === index && <p className="faq-answer">{faq.a}</p>}
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

