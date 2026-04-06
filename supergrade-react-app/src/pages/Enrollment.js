import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Enrollment.css';
import { ArrowIcon } from '../components/Icons';
import img1 from'../assets/01.png'
import img2 from'../assets/02.png'
import img3 from'../assets/03.png'
import img4 from'../assets/04.png'
import img5 from'../assets/05.png'
import img6 from'../assets/06.png'
import img7 from'../assets/07.png'
import img8 from'../assets/08.png'
import img9 from'../assets/09.png'
import img10 from'../assets/10.png'
import img11 from'../assets/11.png'
import img12 from'../assets/12.png'
import EduCrm from '../assets/Education-CRM.png'
import ApplicationAutomation from '../assets/Application-Automation.png'
import PAA from '../assets/Post-Application-Automation.png'
import Niaa from '../assets/NIAA.png'
import Extensions from '../assets/Extension.png'
import MobileApp from '../assets/Mobile-App.png'
import LoanConnect from '../assets/Meritto-Loan-Connect.png'
import Echo from '../assets/Voice-Broadcast.png'
import zing from '../assets/Zing.png'
import LM from '../assets/Lead-Managment.png'
import LN from '../assets/Lead-Nurturing.png'
import UM from '../assets/User-Managment.png'
import MA from '../assets/Marketing-Automation.png'
import RA from '../assets/Report-Analytics.png'
import SR from '../assets/Stratizic-Remarkeitng.png'
import Publisher from '../assets/Publisher-Panel.png'
import WBA from '../assets/WhatsApp-Business-API.png' 
import CM from '../assets/Campaign-Manament.png'
import AB from '../assets/Advance-Form-Builder.png'
import ApplicationManager from '../assets/Application-Manager.png'
import QueryManagementSystem from '../assets/Query-Managment-System.png'
import PaymentManager from '../assets/Payment-Manager.png'
import StudentAdmissionPortal from '../assets/Stuent-Admission-Portal.png'
import Report from'../assets/Reports-Analytics.png'
import GD from '../assets/GD-WAT-and-DPI-Plannning.png'
import Shortlist from '../assets/Short-List-Merit-List.png'
import OnlineSE from '../assets/Online-Scoring-Evaluation.png'
import DocumentVerification from '../assets/Docoument-Verification.png'
import Exam from '../assets/Exam-Vendor-Integration.png'
import ResultImg from '../assets/Result-Deceleration.png'

import collexo from "../assets/collexo-logo.png"; 
import uniapply from "../assets/uniapply-black.png";
import googleplay from "../assets/google-play-1.png"; 
import ios from "../assets/ios.png";
import twitter from "../assets/Twitter-Log-Black.png";
import supergrad from "../assets/Supergrad-Logo.jpg";
import facebook from "../assets/facebook.png";
import linkedin from "../assets/linkedin.png";
import insta from "../assets/insta.jfif";
import youtube from "../assets/youtube.png";
import nopaperforms from "../assets/NoPaperForms-Logo-01.png";
import herologo from "../assets/Supergrad-Logo.jpg";
import meritto from "../assets/meritto.png";
import { X as XIcon, Send as SendIcon, MessageCircle as ChatIcon, Lock as LockIcon } from 'lucide-react';



const Enrollment = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const faqs = [
    {
      question: "How can AI improve student engagement in the admissions process?",
      answer: "AI can personalize student engagement by analyzing data such as previous interactions, behavior patterns, and preferences. Through this, AI-powered tools like chatbots and automated email campaigns ensure that students receive relevant, timely, and personalized communication, increasing their chances of conversion."
    },
    {
      question: "What are the key features of Meritto’s Admission Management Software?",
      isTable: true,
      tableData: [
        { feature: "Education CRM", benefits: "Centralize and nurture all inquiries with advanced lead management, allocation, and marketing automation." },
        { feature: "Application Automation", benefits: "Create interactive, feature-rich forms, manage documents, and give students real-time application visibility." },
        { feature: "Post-Application Automation", benefits: "Automate shortlisting, GD/PI scheduling, merit lists, result declarations, and fee payments." },
        { feature: "Niaa – Education Chatbot", benefits: "Engage and nurture leads 24×7×365 with AI-powered conversational assistance." },
        { feature: "Mobile App", benefits: "Equip teams to manage admissions and track performance on the go." },
        { feature: "Extensions & Integrations", benefits: "Plug-and-play connectors for ERP/SIS, payment gateways, exam vendors, and lead sources." },
        { feature: "Reports & Analytics", benefits: "Real-time dashboards, ROI tracking, and funnel health insights to optimize enrollment." }
      ]
    },
    {
      question: "Can Meritto’s Admission Management Software integrate with learning management systems, payment gateways, and marketing tools?",
      answer: "Yes. Meritto’s Admission Management Software integrates seamlessly with Learning Management Systems (LMS) for smooth student onboarding, Payment Gateways for secure fee collection, and Marketing Tools for unified engagement via WhatsApp, email, SMS, and cloud telephony."
    },
    {
      question: "How does Meritto’s AI help institutions scale their admissions processes?",
      answer: "As the volume of student applications grows, Meritto’s AI helps scale admissions processes by automating repetitive tasks, personalizing communication at scale, and providing predictive insights. This ensures that institutions can handle large numbers of applications without sacrificing quality."
    },
    {
      question: "What is an Admission Software?",
      answer: "An admission software is a comprehensive suite of products that allows you to simplify, streamline, and manage your entire admission process. It is specifically built for admissions to improve the accuracy, efficiency, and effectiveness of each stakeholder involved in the process."
    },
    {
      question: "How is an Admission Management Software different from an ERP?",
      answer: "Admission Management Software focuses specifically on managing the end-to-end admissions process, including application tracking and student inquiries. In contrast, an ERP system is a tool that integrates all business processes. An Admission Management Software offers specialized features tailored specifically for recruitment and admissions workflows."
    },
    {
      question: "What are the advantages of an Admission Management Software?",
      answer: "Having software to manage your admissions helps you scale efficiently, elevates brand reputation, and provides a competitive advantage through data centralization, real-time reports, enhanced applicant experience, and automated processes."
    },
    {
      question: "How can admission management software simplify the admission process?",
      answer: "An admission management system can streamline the admission process by automating administrative tasks, minimizing paperwork, and ensuring data accuracy. It also enhances communication with prospective students and provides valuable insights through data analytics."
    },
    {
      question: "How secure is Meritto’s admission management software in handling sensitive applicant information?",
      answer: "Meritto prioritizes the security of sensitive applicant data with robust features such as encryption, secure user authentication, role-based access controls, and compliance with data protection regulations like GDPR and SOC."
    },
    {
      question: "How does Meritto’s admission management software help improve communication with prospective students?",
      answer: "Meritto offers a unified communication suite that enhances communication with prospective students through automated and personalized email campaigns, SMS notifications, and a dedicated applicant portal. Tools like Echo, Zing, and Amplify maximize engagement."
    },
    {
      question: "What are the key considerations to choose the right Admission Management Software?",
      answer: "Key factors include Integration with existing systems, Cost-effectiveness, Flexibility for future enhancements, Pricing Transparency, and Mobile Accessibility for anytime, anywhere use."
    },
    {
      question: "Why should I invest in Admission Management Software?",
      answer: "The traditional admission cycle is outdated. Today, building a brand is a year-round effort. Students inquire extensively before enrolling. Meritto ensures timely and personalized communication that aligns with potential students’ expectations in today's digital landscape."
    }
  ];

  const testimonials = [
    {
      quote: "SRM University strongly recommends Meritto (formerly known as NoPaperForms) to be the numero uno for all the application management solutions for any university in India and may be world too.",
      author: "Prof. T.V. Gopal",
      designation: "Former Director (Admissions)",
      image: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2021/04/tv-gopal-min-1.jpg",
      univLogo: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2021/04/srmist-min.jpg"
    },
    {
      quote: "We shifted our application management from internal ERP based form to Meritto’ cloud. From on-boarding the platform to internal staff training sessions, they have provided exemplary service and support to make this transition smooth and effortless.",
      author: "Prof. Manoj Kumar Pandey",
      designation: "Chairperson-Corporate Communications",
      image: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2021/04/manoj-kumar-pandey-min.png",
      univLogo: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2021/04/bimtech-min.jpg"
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="enrollment-container">
       {/* Top Banner */}
      <div className="crm-top-banner">
        Meet Mio AI, an industry-ready, high-performance agentic AI - <Link to="/mio" className="announcement-action">
                  Learn More <ArrowIcon color="#0b4cd7" />
                </Link>
      </div>

      {/* Navbar */}
      <nav className="crm-navbar">
        <div className="crm-nav-logo">
          <div className="logo-icon-wrapper">
           <img src={herologo}   className="logo-icon-wrapper-img"/>
          </div>
        </div>
        <div className="crm-nav-links">
          <a href="/">Product <span>&#711;</span></a>
          <a href="/">Solutions <span>&#711;</span></a>
          <a href="/">Community <span>&#711;</span></a>
          <a href="/">Resources <span>&#711;</span></a>
          <a href="/">Company <span>&#711;</span></a>
        </div>
        <div className="crm-nav-actions">
         <Link to="/login" className="btn-outline">
                               Login
                             </Link>
 <Link to="/DemoForm" className="btn-primary">
                     Schedule a Demo
                   </Link>        </div>
      </nav>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Your all-in-one Admission Management Software</h1>
          <p className="hero-subtitle">
            Boost your team's productivity, enhance student experiences, maximize engagement, 
            and guide your prospective students from inquiry to enrollment—all with one unified, 
            powerful platform to attract, engage, and enroll more.
          </p>
          <div className="hero-features">
            <div className="hero-feature-item"><span className="check-icon">✓</span> Education CRM</div>
            <div className="hero-feature-item"><span className="check-icon">✓</span> Application Automation</div>
            <div className="hero-feature-item"><span className="check-icon">✓</span> Post-application Automation</div>
            <div className="hero-feature-item"><span className="check-icon">✓</span> Niaa- The Education Chatbot</div>
            <div className="hero-feature-item"><span className="check-icon">✓</span> Mobile App</div>
          </div>
        </div>
        <div className="hero-form-container">
          <div className="glass-form">
            <h3>Start Your Journey</h3>
            <p>Schedule a personalized demo today.</p>
            <form>
              <div className="input-group">
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className="input-group">
                <input type="email" placeholder="Work Email" required />
              </div>
              <div className="input-group">
                <input type="tel" placeholder="Phone Number" required />
              </div>
              <button type="button" className="demo-btn">Schedule Demo</button>
            </form>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-content">
          <h2>What is an Admission Management Software & why do you need it?</h2>
          <p>The admissions landscape is ever-evolving. From how students connect with organizations to how these organizations manage the entire admissions process, change is the only constant. It often feels like a jigsaw puzzle, with many organizations using independent and siloed solutions, making it frustrating and inefficient. This fragmented approach isn’t ideal for you or your prospective students.</p>
          <p>Admissions shouldn’t be a complex puzzle; it should operate smoothly on a single, unified platform. That’s where Meritto’s Admission Management Software comes in. Our purpose-built platform offers a comprehensive suite of features to efficiently manage the entire student journey. It’s a game-changer, enhancing productivity, unifying your teams, and streamlining your admissions process.</p>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="trusted-section">
        <h2>Trusted & loved by 1000+ educational organizations globally</h2>
        <div className="logo-grid">
           {/* Placeholders for logos, styled via CSS */}
           <div className="logo-item"><img src={img1}alt="Mio animation" className="institute"/> </div>
           <div className="logo-item"><img src={img2}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img3}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img4}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img5}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img6}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img7}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img8}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img9}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img10}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img11}alt="Mio animation" className="institute"/></div>
           <div className="logo-item"><img src={img12}alt="Mio animation" className="institute"/></div>
        </div>
      </section>

      {/* Comprehensive Suite Section */}
      <section className="suite-section">
        <h2>A purpose-built Admission Management Software<br/>for your entire admissions journey</h2>
        <div className="suite-grid">
          <div className="suite-card color-red">
             <img src={EduCrm}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Education CRM</div>
          </div>
          <div className="suite-card color-cyan">
             <img src={ApplicationAutomation}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Application Automation</div>
          </div>
          <div className="suite-card color-green">
             <img src={PAA}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Post-application Automation</div>
          </div>
          <div className="suite-card color-orange">
             <img src={Niaa}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Niaa Chatbot</div>
          </div>
          <div className="suite-card color-gray">
             <img src={Extensions}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Extensions</div>
          </div>
          <div className="suite-card color-blue">
             <img src={MobileApp}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Mobile App</div>
          </div>
          <div className="suite-card color-yellow">
             <img src={LoanConnect}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Meritto Loan Connect</div>
          </div>
          <div className="suite-card color-purple">
             <img src={Echo}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Echo</div>
          </div>
          <div className="suite-card color-purple">
             <img src={zing}alt="Mio animation" className="suite-icon"/>
             <div className="suite-title">Zing</div>
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="detail-section">
        <div className="detail-content">
          <h2>Centralize, engage, and convert students with our end-to-end Education CRM</h2>
          <p>Drive your conversions with the most advanced CRM built specifically for the education industry. Personalize and nurture more efficiently than ever.</p>
          <a href="#know-more" className="know-more-link">Know More <span>→</span></a>
        </div>
        <div className="detail-grid">
           <div className="suite-card color-purple">
              <img src={LM}alt="Mio animation" className="suite-icon"/>
              <span>Lead Management</span>
           </div>
            <div className="suite-card color-purple">
              <img src={LN}alt="Mio animation" className="suite-icon"/>
              <span>Lead Nurturing</span>
           </div>
            <div className="suite-card color-purple">
              <img src={UM}alt="Mio animation" className="suite-icon"/>
              <span>User Management</span>
           </div>
            <div className="suite-card color-purple">
              <img src={MA}alt="Mio animation" className="suite-icon"/>
              <span>Marketing Automation</span>
           </div>
            <div className="suite-card color-purple">
              <img src={CM}alt="Mio animation" className="suite-icon"/>
              <span>Campaign Management</span>
           </div>
           <div className="suite-card color-purple">
              <img src={RA}alt="Mio animation" className="suite-icon"/>
              <span>Report and Analytics</span>
           </div>
           <div className="suite-card color-purple">
              <img src={SR}alt="Mio animation" className="suite-icon"/>
              <span>Strategic Remarketing</span>
           </div>
           <div className="suite-card color-purple">
              <img src={Publisher}alt="Mio animation" className="suite-icon1"/>
              <span>Publisher Panel</span>
           </div>
           <div className="suite-card color-purple1">
              <img src={WBA}alt="Mio animation" className="suite-icon1"/>
              <span>WhatsApp Business API</span>
           </div>
        </div>
      </section>

      <section className="detail-section reverse">
        <div className="detail-content">
           <h2>Create advanced, feature-rich application forms using automation</h2>
           <p>Managing and scaling your admissions has never been this easy. Application automation lets your prospects undergo an interactive experience and observe the status of all applications in real time at one place.</p>
           <a href="#know-more" className="know-more-link">Know More <span>→</span></a>
        </div>
        <div className="detail-grid">
           <div className="suite-card color-cyan">
              <img src={AB}alt="Mio animation" className="suite-icon1"/>
              <span>Advance Form Builder</span>
           </div>
           <div className="suite-card color-cyan">
              <img src={ApplicationManager}alt="Mio animation" className="suite-icon1"/>
              <span>Application Manager</span>
           </div>
           <div className="suite-card color-cyan">
              <img src={StudentAdmissionPortal}alt="Mio animation" className="suite-icon1"/>
              <span>Student Admission Portal</span>
           </div>
           <div className="suite-card color-cyan">
              <img src={PaymentManager}alt="Mio animation" className="suite-icon1"/>
              <span>Payment Manager</span>
           </div>
           <div className="suite-card color-cyan">
              <img src={QueryManagementSystem}alt="Mio animation" className="suite-icon1"/>
              <span>Query Management System</span>
           </div>
           <div className="suite-card color-cyan">
              <img src={Report}alt="Mio animation" className="suite-icon1"/>
              <span>Application Report and Analytics</span>
           </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-content">
          <h2>Drive your admissions seamlessly with post-application automation</h2>
          <p>Manage your shortlisting, examinations, merit lists, slot booking and declare results, all at one place. Plan paperless GD-PI and evaluations. Share documents like admit card, interview call letter, provisional enrollment letter, etc. Accept token fee payments and manage refunds online. All this can happen virtually too!</p>
          <a href="#know-more" className="know-more-link">Know More <span>→</span></a>
        </div>
        <div className="detail-grid">
           <div className="suite-card color-purple">
              <img src={GD}alt="Mio animation" className="suite-icon"/>
              <span>GD-WAT and PI Planning</span>
           </div>
            <div className="suite-card color-purple">
              <img src={Shortlist}alt="Mio animation" className="suite-icon"/>
              <span>Shortlist/Merit List</span>
           </div>
            <div className="suite-card color-purple">
              <img src={OnlineSE}alt="Mio animation" className="suite-icon"/>
              <span>Online Scoring and Evaluation</span>
           </div>
            <div className="suite-card color-purple">
              <img src={DocumentVerification}alt="Mio animation" className="suite-icon"/>
              <span>Document Verification</span>
           </div>
            <div className="suite-card color-purple">
              <img src={Exam}alt="Mio animation" className="suite-icon"/>
              <span>Exam Vendor Integration</span>
           </div>
           <div className="suite-card color-purple">
              <img src={ResultImg}alt="Mio animation" className="suite-icon"/>
              <span>Result Declaration</span>
           </div>
        </div>
      </section>
      

      {/* Niaa Chatbot Section */}
      <section className="niaa-chatbot-section py-5" id="niaa-section">
        <div className="niaa-container">
          <div className="niaa-row">
            <div className="niaa-col-grid">
              <div className="grid-view">
                <ul>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Cosnolidate-Chat-History.png" alt="Consolidated Chat History" />
                      <div className="grid-text">Consolidated Chat History</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Natural-Language.png" alt="Natural Language" />
                      <div className="grid-text">Natural Language</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Request-a-Call-Back.png" alt="Request a Callback" />
                      <div className="grid-text">Request a Callback</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Roi-Module.png" alt="ROI Module" />
                      <div className="grid-text">ROI Module</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Url-Persoanlization.png" alt="URL Personalization" />
                      <div className="grid-text">URL Personalization</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/WhatsApp-Integration.png" alt="WhatsApp Integration" />
                      <div className="grid-text">WhatsApp Integration</div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="niaa-col-content">
              <h2 className="fs26 mb-2">Boost your student engagement with Niaa, our purpose-built Education Chatbot</h2>
              <p>Automate student engagement with a conversational chatbot for education. Meet the smartest admission assistant that nurtures your incoming leads effortlessly 24*7*365.</p>
              <a href="/chatbot-for-education/" target="_blank" className="know-more-link" rel="noopener">Know More <span>→</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* Extensions Section */}
      <section className="extensions-section py-5" id="exten">
        <div className="niaa-container">
          <div className="niaa-row no-reverse">
            <div className="niaa-col-content">
              <h2 className="fs26 mb-2">Maximize your productivity with plug and play extensions</h2>
              <p>Use extensions for seamless integrations with lead generation websites for education, chatbots, cloud
                  telephony, exam vendors, payment gateways, and Enterprise Resource Planning (ERP)/Security and
                  Intelligence Services (SIS). These simple yet powerful plug-and-play extensions go a long way in
                  centralizing your data and increasing your efficiency.
              </p>
              <a href="/extensions-and-integrations/" target="_blank" className="know-more-link" rel="noopener">Know More <span>→</span></a>
            </div>

            <div className="niaa-col-grid">
              <div className="grid-view pointerNone">
                <ul className="text-center">
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/ERP-SIS.png" alt="ERP/SIS" />
                      <div className="grid-text">ERP/SIS</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Exam-Platfrom.png" alt="Exam Platforms" />
                      <div className="grid-text">Exam Platforms</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Cloud-Telephoney.png" alt="Cloud Telephony" />
                      <div className="grid-text">Cloud Telephony</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Lead-Generation.png" alt="Lead Generation" />
                      <div className="grid-text">Lead Generation</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Social-Plugin.png" alt="Social Plugins" />
                      <div className="grid-text">Social Plugins</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Pyment-GateWay.png" alt="Payment Gateway Plugin" />
                      <div className="grid-text">Payment Gateway Plugin</div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="mobile-app-section py-5" id="app">
        <div className="niaa-container">
          <div className="niaa-row">
            <div className="niaa-col-grid">
              <div className="grid-view pointerNone">
                <ul className="text-center">
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/In-App-Calling.png" alt="In-App Calling" />
                      <div className="grid-text">In-App Calling</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Email-WhatsApp-SMS.png" alt="Email, SMS & WhatsApp" />
                      <div className="grid-text">Email, SMS & WhatsApp</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Caller-Id.png" alt="Caller ID" />
                      <div className="grid-text">Caller ID</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Lead-Application-Manager.png" alt="Lead & Application Manager" />
                      <div className="grid-text">Lead & Application Manager</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Voice-Search.png" alt="Voice Search" />
                      <div className="grid-text">Voice Search</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Voice-Note.png" alt="Voice Notes" />
                      <div className="grid-text">Voice Notes</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Check-in-Check-Out.png" alt="Check in/Check out" />
                      <div className="grid-text">Check in/Check out</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Push-Notification.png" alt="Push Notifications" />
                      <div className="grid-text">Push Notifications</div>
                    </div>
                  </li>
                  <li>
                    <div className="em-list">
                      <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/08/Counsellor-Dashboard.png" alt="On-ground Team Dashboard" />
                      <div className="grid-text">On-ground Team Dashboard</div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="niaa-col-content">
              <h2 className="fs26 mb-2">Enable, equip, and empower your on-ground teams with Meritto’s mobile app</h2>
              <p>Connect and nurture your prospective students on the go with just a tap. Keep a track of your
                  admission health and marketing spends with intuitive dashboards.
              </p>
              <a href="/mobile-app/" target="_blank" className="know-more-link" rel="noopener">Know More <span>→</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* Loan, Echo, Zing Section */}
      <section className="lez-section py-5" id="loan-echo-zing">
        <div className="niaa-container">
          <h2 className="lez-main-heading mb-5 text-center">Seize every opportunity to attract, engage, and enroll students</h2>
          
          <div className="lez-cards-grid">
            {/* Echo Card */}
            <div className="lez-card-wrapper">
              <div className="lez-card bg-lightblue">
                <h3 className="lez-card-title">Make conversations that convert students with Echo</h3>
                <p>Centralize all your one-to-one WhatsApp interactions, transforming each conversation into an opportunity for engagement and conversion.</p>
                <ul className="lez-list">
                  <li><span className="check-icon-small">✓</span> Automatic lead creation</li>
                  <li><span className="check-icon-small">✓</span> Personalized communication</li>
                  <li><span className="check-icon-small">✓</span> Pre-set templates</li>
                  <li><span className="check-icon-small">✓</span> Chat history for insightful records</li>
                  <li><span className="check-icon-small">✓</span> Insightful & accessible reporting</li>
                </ul>
                <a href="/whatsapp-live-chat-for-education-organizations/" target="_blank" className="know-more-link mt-3" rel="noopener">Know More <span>→</span></a>
              </div>
            </div>

            {/* Zing Card */}
            <div className="lez-card-wrapper">
              <div className="lez-card bg-lightred">
                <h3 className="lez-card-title">Seize the conversion opportunities with Zing</h3>
                <p>Get real-time alerts, or “Zing,” as we call it, on the most critical student and learner activities through mobile, browser, and on-site notifications.</p>
                <ul className="lez-list">
                  <li><span className="check-icon-small">✓</span> Real-time alerts</li>
                  <li><span className="check-icon-small">✓</span> Customized interactions based on real-time data</li>
                  <li><span className="check-icon-small">✓</span> Lead prioritization</li>
                  <li><span className="check-icon-small">✓</span> Access history of all notifications</li>
                </ul>
                <a href="/real-time-sales-enrollment-notification-alert-zing/" target="_blank" className="know-more-link mt-3" rel="noopener">Know More <span>→</span></a>
              </div>
            </div>

            {/* Loan Card */}
            <div className="lez-card-wrapper">
              <div className="lez-card bg-lightyellow">
                <h3 className="lez-card-title">Minimize student drop-offs with enhanced financial accessibility</h3>
                <p>Streamline the loan process by quickly and easily connecting loan-seeking students with suitable options directly through their student portal.</p>
                <ul className="lez-list">
                  <li><span className="check-icon-small">✓</span> Loan guidance</li>
                  <li><span className="check-icon-small">✓</span> Lender connectivity</li>
                  <li><span className="check-icon-small">✓</span> Loan accessibility</li>
                  <li><span className="check-icon-small">✓</span> One-stop loan assistance</li>
                  <li><span className="check-icon-small">✓</span> Enrollment optimization</li>
                </ul>
                <a href="/meritto-loan-connect/" target="_blank" className="know-more-link mt-3" rel="noopener">Know More <span>→</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section py-5">
        <div className="niaa-container text-center">
          <h2 className="fs26 mb-3">Still unsure about how Meritto’s Admission Management Software can empower you?</h2>
          <p className="mb-5">Then watch this quick video to find out more, in just a few minutes.</p>
          <div className="video-wrapper">
            <iframe 
              width="100%" 
              height="480" 
              src="https://www.youtube.com/embed/dQeikU7VvKw" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Testimonial Slider Section */}
      <section className="testimonial-section py-5">
        <div className="niaa-container">
          <div className="testimonial-slider-container">
            <div className="testimonial-track" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
              {testimonials.map((t, index) => (
                <div key={index} className="testimonial-slide">
                  <div className="testimonial-card">
                    <div className="testimonial-image-wrapper">
                      <img src={t.image} alt={t.author} className="testimonial-author-img" />
                    </div>
                    <div className="testimonial-content">
                      <div className="quote-icon">“</div>
                      <p className="testimonial-quote">{t.quote}</p>
                      <div className="testimonial-footer">
                        <div className="author-info">
                          <h4 className="author-name">{t.author}</h4>
                          <p className="author-designation">{t.designation}</p>
                        </div>
                        <div className="univ-logo-wrapper">
                          <img src={t.univLogo} alt="University Logo" className="univ-logo" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Slider Navigation */}
            <div className="slider-nav">
              <button onClick={prevSlide} className="nav-btn prev-btn" aria-label="Previous slide">←</button>
              <div className="slide-dots">
                {testimonials.map((_, index) => (
                  <button 
                    key={index} 
                    onClick={() => setActiveSlide(index)} 
                    className={`dot ${index === activeSlide ? 'active' : ''}`}
                  ></button>
                ))}
              </div>
              <button onClick={nextSlide} className="nav-btn next-btn" aria-label="Next slide">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section py-5">
        <div className="niaa-container">
          <div className="faq-header text-center mb-5">
            <h2 className="fs26 mb-2">Frequently Asked Questions</h2>
            <p className="text-muted">Get answers to frequently asked questions about Meritto’s admission management software.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${activeFaq === index ? 'active' : ''}`}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  <span className="faq-icon">✅</span>
                  <span className="faq-q-text">{faq.question}</span>
                  <span className="faq-toggle-arrow">{activeFaq === index ? '−' : '+'}</span>
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-inner">
                    {faq.isTable ? (
                      <div className="faq-table-wrapper">
                        <p className="mb-3">The following are the key features of Meritto’s Admission Management Software:</p>
                        <table className="faq-table">
                          <thead>
                            <tr>
                              <th>Feature</th>
                              <th>Benefits</th>
                            </tr>
                          </thead>
                          <tbody>
                            {faq.tableData.map((row, rIndex) => (
                              <tr key={rIndex}>
                                <td className="font-weight-bold">{row.feature}</td>
                                <td>{row.benefits}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p>{faq.answer}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="faq-footer mt-5 text-center">
            <div className="faq-cta-box">
              <h3 className="fs24 mb-0">Still Have questions?</h3>
              <a href="mailto:connect@meritto.com" className="email-cta-btn">Email Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner Section */}
      <section className="cta-banner-section py-5">
        <div className="niaa-container">
          <div className="cta-banner-card">
            <div className="cta-banner-content">
              <h2 className="cta-banner-title">Have more questions?</h2>
              <p className="cta-banner-description">
                Get a live demo of how Meritto’s purpose-built Admission Management Software can streamline your entire admissions process.
              </p>
            </div>
            <div className="cta-banner-action">
              <button className="cta-demo-btn">Schedule a demo</button>
            </div>
          </div>
        </div>
      </section>
      <footer className="crm-footer-section">
        <div className="crm-footer-main">
          <div className="crm-footer-brand-col">
            <img
              src={supergrad}
              alt="super-grad logo"
              className="crm-footer-brand-logo"
              loading="lazy"
            />
            <a href="tel:+917303393210" className="crm-footer-contact-link">+91-7303393210</a>
            <a href="mailto:connect@meritto.com" className="crm-footer-contact-link">connect@meritto.com</a>

            <div className="crm-footer-socials">
              <a href="https://www.linkedin.com" aria-label="LinkedIn"><img
              src={linkedin}
              alt="Linked In"
              className="crm-footer-social-icon"
              loading="lazy"
            />
            </a>
              <a href="https://www.twitter.com" aria-label="X"><img
              src={twitter}
              alt="Twitter"
              className="crm-footer-social-icon"
              loading="lazy"
            /></a>
              <a href="https://www.facebook.com/home.php" aria-label="Facebook"><img
              src={facebook}
              alt="Facebook"
              className="crm-footer-social-icon"
              loading="lazy"/>
                </a>
              <a href="https://www.instagram.com/?hl=en" aria-label="Instagram"><img
              src={insta}
              alt="Instagram"
              className="crm-footer-social-icon"
              loading="lazy"/>
              </a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><img
              src={youtube}
              alt="Youtube"
              className="crm-footer-social-icon"
              loading="lazy"/>
              </a>
            </div>

            <div className="crm-footer-app-badges">
              <a href='https://play.google.com/' arial-label="playstore">
              <img
                src={googleplay}
                alt="Google Play"
                loading="lazy"
              />
              </a>
              <a href='https://www.apple.com/in/app-store/' arial-label="appstore">
              <img
                src={ios}
                alt="App Store"
                loading="lazy"
              />
              </a>
            </div>
          </div>

          <div className="crm-footer-links-grid">
            {[
              {
                title: 'Product',
                links: [
                  'Enrollment Cloud',
                  'Education CRM',
                  'Application Platform',
                  'Payment Cloud',
                  'Echo',
                  'Niaa - The Education Chatbot',
                  'Mobile App',
                  'Admission Management Software'
                ]
              },
              {
                title: 'Industries',
                links: [
                  'EdTech',
                  'Coaching & Training Institutes',
                  'K12 Schools',
                  'Preschool & Play Schools',
                  'Online Degree Programmes',
                  'Higher Education',
                  'Study Abroad Consultants'
                ]
              },
              {
                title: 'Community',
                links: [
                  'Academy by Meritto',
                  'Illuminate by Meritto',
                  'Insights by Meritto',
                  'Founders Table',
                  'Videos',
                  'Quick Reads',
                  'Enrollymics by Meritto',
                  'Evolve by Meritto',
                  'Blog',
                  'Meritto AI Labs'
                ]
              },
              {
                title: 'Company',
                links: [
                  'About Us',
                  'Our Partners',
                  'Success Stories',
                  'Contact Us',
                  'Career',
                  'Media Kit',
                  'Security & Compliance'
                ]
              }
            ].map((group) => (
              <div className="crm-footer-link-col" key={group.title}>
                <h4>{group.title} &rarr;</h4>
                <ul>
                  {group.links.map((link) => (
                    <li key={link}><a href="/">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="crm-footer-middle">
          <div className="crm-footer-middle-left">
            <img
              src={nopaperforms}
              alt="Nopaperforms logo"
              className="crm-footer-middle-logo"
              loading="lazy"
            />
            <p>All Rights Reserved © 2026 NoPaperForms Solutions Limited</p>
          </div>
          <div className="crm-footer-middle-right">
            <span>Our Businesses</span>
            <div className="crm-footer-business-logos">
              <img src={meritto} alt="Business logo 1" loading="lazy" />
              <img src={collexo} alt="Business logo 2" loading="lazy" />
              <img src={uniapply} alt="Business logo 3" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="crm-footer-bottom">
          <a href="/">Privacy Policy</a>
          <span>|</span>
          <a href="/">Terms and Conditions</a>
          <span>|</span>
          <a href="/">Security &amp; Compliance</a>
        </div>
      </footer>


      {/* Floating Chat Widget */}
      <div className={`crm-chat-widget ${isChatOpen ? 'is-open' : ''}`}>
        {isChatOpen && (
          <div className="crm-chat-window">
            <div className="crm-chat-header">
              <div className="crm-chat-header-info">
                <div className="crm-chat-avatar-status">
                  <div className="crm-chat-avatar">AI</div>
                  <span className="crm-chat-status-dot"></span>
                </div>
                <div>
                  <h4>Mio AI</h4>
                  <p>Always online</p>
                </div>
              </div>
              <button className="crm-chat-close" onClick={toggleChat} aria-label="Close chat">
                <XIcon size={20} />
              </button>
            </div>
            <div className="crm-chat-messages">
              <div className="crm-chat-message bot">
                <p>Hi there! 👋 How can I help you today?</p>
                <span>10:24 AM</span>
              </div>
            </div>
            <form className="crm-chat-input-area" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit" className="crm-chat-send-btn">
                <SendIcon size={18} />
              </button>
            </form>
          </div>
        )}
        <button 
          className="crm-chat-toggle-btn" 
          onClick={toggleChat}
          aria-label={isChatOpen ? "Close chat" : "Open chat"}
        >
          {isChatOpen ? <XIcon size={24} /> : <ChatIcon size={24} />}
          {!isChatOpen && <span className="crm-chat-notification">1</span>}
        </button>
      </div>
    </div>
    
  );
};

export default Enrollment;
