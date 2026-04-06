
import React, { useEffect, useState } from "react";
import { Lock, Home, UserRoundPlus,SquareUserRound, IdCard,X, HandCoins,Megaphone,ChartColumnDecreasing ,Send,MessageCircle} from "lucide-react";
import "./OnlineDegree-Page.css";
import Header from "../components/Header";
import Footer from '../components/Footer';
import herologo from "../img/Supergrad-Logo.jpg";
import lead from "../img/Lead.png";
import Communication from "../img/Communication.png";
import Dv from "../img/Dv.png";
import dashboard from "../img/dashboard.png";
import report from "../img/reporting.png";
import channel from "../img/channel.png";
import enrollments from "../img/enrollment.png";
import paymentplatform  from "../img/PaymentPlateform.png";
import EMIpayment from "../img/EMI.png";
import OpportunityManager from "../img/Opportunity-Manager.png";
import ecosystem from  "../img/ecosystem.png";
import supergrad from "../img/Supergrad-Logo.jpg";
import linkedin from "../img/linkedin.png";
import twitter from "../img/Twitter-Log-Black.png";
import facebook from "../img/facebook.png";
import insta from "../img/insta.png";
import youtube from "../img/youtube.png";
import googleplay from "../img/Googleplay.png";
import ios from "../img/ios.png";
import nopaperforms from "../img/NoPaperForms-Logo.png";
import meritto from "../img/meritto.png";
import collexo from "../img/collexo-logo.png";
import uniapply from "../img/uniapply-black.png";
import { Link } from "react-router-dom";




function OnlineDegreePage(){

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const faqData =[{
    question:"What is admission software for online courses?",
    answer :"An admission software for online courses is a platform that manages the complete admission lifecycle, from lead generation to enrollment, specifically for e-learning and online education providers. It enables automated follow-ups, seamless application tracking, and payment integration, helping online course providers scale faster and enroll more students efficiently. Meritto empowers online degree providers to automate admissions and maximize their enrollment potential."
  },
{
  question:"How does Meritto automate the learner enrollment process for online degree programmes?",
  answer :"Meritto’s CRM for Online Degree Programmes automates the admissions process by replacing manual, fragmented workflows with a unified, AI-powered system that manages the entire student journey, from inquiry to enrollment.It begins with instant lead capture from websites, campaigns, walk-ins, or partners. Leads are then auto-qualified, segmented, and assigned to the right counselor, ensuring no opportunity is lost. Students move through a digital-first application process, where forms, documents, and fee payments are managed seamlessly.At every stage, Meritto drives conversions with personalized nudges and multi-channel communication across WhatsApp, SMS, email, and calls. Meanwhile, admissions teams gain real-time insights into applicant intent and stage progression, enabling them to focus on high-potential candidates while the system handles repetitive follow-ups.With integrated dashboards, ROI tracking, and automated reporting, institutions not only enroll faster but also scale smarter. In short, Meritto turns admissions into a streamlined, data-driven engine that boosts efficiency, engagement, and enrollment outcomes."
},
{
  question:"What makes Meritto’s Online Degree Programmes CRM different from generic CRM software?",
  answer:"Generic CRMs fall short in managing the scale and complexity of online admissions, which is where Meritto stands out. Its Online Degree CRM automates lead capture, application workflows, document management, and payment collection, all while providing real-time ROI dashboards. Universities offering online programs trust Meritto because it enables them to enroll at scale, engage students digitally, and optimize every campaign, capabilities that generic CRMs don’t provide."
},
{
  question:"Why do leading Online Degree Programmes trust Meritto?",
  answer:"Universities offering online degrees trust Meritto because it enables them to scale admissions nationally and globally. With integrated lead capture, online application workflows, secure payment gateways, and real-time ROI dashboards, Meritto empowers institutions to enroll large student bases efficiently."
},
{
  question:"Can Meritto’s CRM use AI to improve lead allocation and counselor efficiency?",
  answer :"Yes. Meritto’s intelligent allocation engine uses AI signals like lead score, course interest, geography, and channel source to assign leads dynamically to the right counselors. This ensures faster response times and better engagement without manual intervention."
},
{
  question :"How does Meritto’s AI engine streamline the enrollment journey for online programs?",
  answer:"Meritto’s AI-powered workflows analyze student behavior and lead activity to prioritize follow-ups, personalize communication, and nudge students toward enrollment. From first inquiry to final payment, AI ensures every action is context-aware and timed to maximize conversion opportunities."
}
];


const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  }

  const images = 
  ["https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-1.png",
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-2.png",
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-3.png",
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-4.png"
  ];

  const [current, setcurrent] =useState(0);

  useEffect(()=>{
    const interval = setInterval(()=>{
      setcurrent((prev)=>(prev+1)% images.length);
    },3000);
    return()=>clearInterval(interval);
  },[]);

  const nextSlide = ()=>{
    setcurrent ((prev)=>(prev+1)%images.length);
  };

  const prevSlide = ()=>{
    setcurrent ((prev)=>(prev-1+images.length)%images.length);
  };





    return(
        <div className="Online-Degree-Page">
             <Header />

       {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text"> Admission Software For Online Courses</span>
          </div>

          <h1 className="hero-heading">
           Scale enrollments with<br></br>Meritto CRM for<br></br><span>Online Degree Programs</span>
          </h1>

          <p className="hero-subheading">
           An all-in-one platform designed to automate your enrollment workflow, drive growth, and ensure full DEB compliance, so you can focus on scaling your online degree programs, diplomas, and certifications effortlessly.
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

      {/* Hero Text area */}
      <section className="Hero-text-Section"> 
        <div className="Hero-text-contain">
          <h2>Scale. Automate. Comply.</h2>
          <p>With end-to-end student lifecycle management, advanced automation, and built-in compliance features, Meritto optimizes every step of the process, 
            from inquiry to enrollment. By centralizing leads from multiple sources, automating engagement, prioritizing leads, handling document verification, 
            ensuring compliance with UGC and DEB guidelines, and streamlining payment processes, our platform enables universities to deliver a personalized, compliant,
             and scalable experience. Purpose-built for online degree programs, 
            Meritto is the ultimate solution for you to excel in providing digital-first experiences.</p>
        </div>
        <div className="Hero-text-grid">
          <div className="hero-card">
           <div className="hero-card-icon"> 
            <UserRoundPlus color="rgb(237, 92, 92)" size={50}/></div>
            <p>Custom enrollment journey workflow</p>
          </div>
          <div className="hero-card">
          <div className="hero-card-icon">
          <SquareUserRound color="rgb(237, 92, 92)" size={50}/></div>
            <p>Unified student enrollment portal</p>
          </div>
           <div className="hero-card">
          <div className="hero-card-icon">
          <Megaphone color="rgb(237, 92, 92)" size={50}/></div>
            <p>Multiple channel partner collaboration</p>
          </div>
           <div className="hero-card">
          <div className="hero-card-icon">
          <ChartColumnDecreasing  color="rgb(237, 92, 92)" size={50}/></div>
            <p>Advanced reports & analytics</p>
          </div>
           <div className="hero-card">
          <div className="hero-card-icon">
          <IdCard color="rgb(237, 92, 92)" size={50}/></div>
            <p>Integrated DEB compliance</p>
          </div>
           <div className="hero-card">
          <div className="hero-card-icon">
          <HandCoins color="rgb(237, 92, 92)" size={50}/></div>
            <p>In-built payment collection platform</p>
          </div>
        </div>
      </section>

      {/* lead Section */}
      <section className="lead-section">
        <div className="lead-contain">
          <div className="lead-contain-text">
            <h2>Manage leads and applications<br/>effortlessly</h2>
            <p>Centralize leads from all sources in one place and automate allocation with intelligent workflows. Real-time updates on conversion status and timelines within unified profiles help you make faster,
               informed decisions. So every opportunity is captured, and your focus stays on driving enrollments and program growth.</p>
          </div>
          <div className="lead-contain-grid">
            <div className="lead-contain-card">
              <p>Centralize lead <br></br>management</p>
            </div>
            <div className="lead-contain-card">
              <p>Allocate leads smartly with nudges</p>
            </div>
            <div className="lead-contain-card">
              <p>Get one view lead and application profiles</p>
            </div>
            <div className="lead-contain-card">
              <p>Prioritize engagement through lead score</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
        <div className="lead-section-img">
          <img src={lead} alt="leadimg"/>
        </div>
      </section>

      {/* Communication Section */}
      <section className="Communication-section">
         <div className="Communication-section-img">
          <img src={Communication} alt="Communicationimg"/>
        </div>
        <div className="Communication-contain">
          <div className="Communication-contain-text">
            <h2>Engage students with the Unified Communication Suite</h2>
            <p>Stay connected with leads at every touchpoint. With smart automation and omnichannel tools, you can engage students when it matters most, guiding them seamlessly toward enrollment.</p>
          </div>
          <div className="Communication-contain-grid">
            <div className="Communication-contain-card">
              <p>Automate communication with engagement flowst</p>
            </div>
            <div className="Communication-contain-card">
              <p>Nurture leads across multiple channels</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
      </section>

       {/* Boost conversions Section */}
      <section className="Boost-conversions-section">
        <div className="Boost-conversions-contain">
          <div className="Boost-conversions-contain-text">
            <h2>Boost conversions with Modern Engagement Tools</h2>
            <p>Connect, communicate, and convert more with a powerful set of innovative solutions to boost student engagement and drive enrollment growth.</p>
          </div>
          <div className="Boost-conversions-contain-grid">
            <div className="Boost-conversions-contain-card">
              <p>Engage one-on-one with WhatsApp Live Chat</p>
            </div>
            <div className="Boost-conversions-contain-card">
              <p>Get real-time notifications on critical student actions</p>
            </div>
            <div className="Boost-conversions-contain-card">
              <p>Scale outreach with voice broadcast campaigns</p>
            </div>
            <div className="Boost-conversions-contain-card">
              <p>Provide 24/7 support to prospective students</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
         <div className="Boost-conversions-section-img">
      <img src={images[current]} alt="slider" />
      <button className="prev" onClick={prevSlide}>‹</button>
      <button className="next" onClick={nextSlide}>›</button>
        </div>
      </section>

       {/* document verification Section */}
      <section className="document-verification-section">
         <div className="document-verification-section-img">
          <img src={Dv} alt="documentverificationimg"/>
        </div>
        <div className="document-verification-contain">
          <div className="document-verification-contain-text">
            <h2>Ensure DEB Compliance and simplify document verification</h2>
            <p>Keep compliance integrated at every step, from real-time DEB ID verification to automatic submission of enrollment data to the Distance Education Bureau. With DocVerify, document verification is fully automated, eliminating manual errors
               and streamlining the process—helping you accelerate enrollments without delays.</p>
          </div>
          <div className="document-verification-contain-grid">
            <div className="document-verification-contain-card">
              <p>Stay fully compliant with DEB regulations</p>
            </div>
            <div className="document-verification-contain-card">
              <p>Automate document verification with DocVerify</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
      </section>

       {/* enrollment dashboard Section */}
      <section className="enrollment-dashboard-section">
        <div className="enrollment-dashboard-contain">
          <div className="enrollment-dashboard-contain-text">
            <h2>Empower students with an intuitive enrollment dashboard</h2>
            <p>Guide your prospective students through every step of the enrollment journey, from application to payment,
               on a single, easy-to-use, and fully customizable platform.</p>
          </div>
          <div className="enrollment-dashboard-contain-grid">
            <div className="enrollment-dashboard-contain-card">
              <p>Showcase your USPs, updates, and promotions</p>
            </div>
            <div className="enrollment-dashboard-contain-card">
              <p>Keep students on track with the enrollment journey view</p>
            </div>
            <div className="enrollment-dashboard-contain-card">
              <p>Provide easy access to payment tracking</p>
            </div>
            <div className="enrollment-dashboard-contain-card">
              <p>Simplify query management for a better experience</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
         <div className="enrollment-dashboard-section-img">
          <img src={dashboard} alt="enrollmentdashboardimg"/>
        </div>
      </section>

      {/* Reporting Section */}
      <section className="reporting-section">
         <div className="reporting-section-img">
          <img src={report} alt="reportingimg"/>
        </div>
        <div className="reporting-contain">
          <div className="reporting-contain-text">
            <h2>Ensure DEB Compliance and simplify document verification</h2>
            <p>Keep compliance integrated at every step, from real-time DEB ID verification to automatic submission of enrollment data to the Distance Education Bureau. With DocVerify, document verification is fully automated, eliminating manual errors
               and streamlining the process—helping you accelerate enrollments without delays.</p>
          </div>
          <div className="reporting-contain-grid">
            <div className="reporting-contain-card">
              <p>Stay fully compliant with DEB regulations</p>
            </div>
            <div className="reporting-contain-card">
              <p>Automate document verification with DocVerify</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
      </section>

       {/*channel partners Section */}
      <section className="channel-partners-section">
        <div className="channel-partners-contain">
          <div className="channel-partners-contain-text">
            <h2>Collaborate seamlessly with multiple channel partners</h2>
            <p>Expand enrollments through multiple channel partners on one platform. With robust APIs on Dev-Portal, Meritto enables centralization of lead management, real-time data flow of students, and seamless collaboration so you 
              can scale revenue-generating partnerships without any operational challenges.</p>
          </div>
          <div className="channel-partners-contain-grid">
            <div className="channel-partners-contain-card">
              <p>Automate lead capturing with accurate attribution</p>
            </div>
            <div className="channel-partners-contain-card">
              <p>Enable mutual lead nurturing with controlled access</p>
            </div>
            <div className="channel-partners-contain-card">
              <p>Automate lead & post-enrollment data sharing</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
         <div className="channel-partners-section-img">
          <img src={channel} alt="channelpartnersimg"/>
        </div>
      </section>

       {/* Manage enrollments Section */}
      <section className="Manage-enrollments-section">
         <div className="Manage-enrollments-section-img">
          <img src={enrollments} alt="Manageenrollmentsimg"/>
        </div>
        <div className="Manage-enrollments-contain">
          <div className="Manage-enrollments-contain-text">
            <h2>Manage enrollments on the go</h2>
            <p>Empower your teams to manage the entire enrollment workflows with the intuitive Meritto mobile app. It allows you to capture leads, follow up in real time, 
              and stay connected, from field visits to events, and everywhere in between.</p>
          </div>
          <div className="Manage-enrollments-contain-grid">
            <div className="Manage-enrollments-contain-card">
              <p>Manage leads and applications with the Mobile App</p>
            </div>
            <div className="Manage-enrollments-contain-card">
              <p>Communicate via In-app calling, SMS, and WhatsApp</p>
            </div>
            <div className="Manage-enrollments-contain-card">
              <p>Integrate with cloud telephony partners</p>
            </div>
            <div className="Manage-enrollments-contain-card">
              <p>Use geo-tracking for route planning</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
      </section>

       {/*payment platform Section */}
      <section className="payment-platform-section">
        <div className="payment-platform-contain">
          <div className="payment-platform-contain-text">
            <h2>Simplify fee management with an in-built payment platform</h2>
            <p>Whether it’s automating fee collection and settlements, offering multiple payment options, collecting fees upfront, optimizing cash flow, 
              or parent communication, it covers everything.Collect fees through</p>
          </div>
          <div className="payment-platform-contain-grid">
            <div className="payment-platform-contain-card">
              <p>Collect fees through multiple payment modes</p>
            </div>
            <div className="payment-platform-contain-card">
              <p>Auto-debit fees on due dates</p>
            </div>
            <div className="payment-platform-contain-card">
              <p>Access a comprehensive financial dashboard</p>
            </div>
            <div className="payment-platform-contain-card">
              <p>Simplify reconciliation and settlements</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
         <div className="payment-platform-section-img">
          <img src={paymentplatform} alt="paymentplatformimg"/>
        </div>
      </section>

       {/* EMI payment Section */}
      <section className="EMI-payment-section">
         <div className="EMI-payment-section-img">
          <img src={EMIpayment} alt="EMIpaymentimg"/>
        </div>
        <div className="EMI-payment-contain">
          <div className="EMI-payment-contain-text">
            <h2>Offer flexible EMI payment options</h2>
            <p>Eliminate the financial barriers for students and parents by enabling them to pay fees through short-term EMIs. And collect the upfront fee on day 1 from our loan partners, 
              ensuring financial stability for your organization.</p>
          </div>
          <div className="EMI-payment-contain-grid">
            <div className="EMI-payment-contain-card">
              <p>Secure the full fee upfront</p>
            </div>
            <div className="EMI-payment-contain-card">
              <p>Boost enrollment and retain students</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
      </section>

       {/*Opportunity Manager Section */}
      <section className="Opportunity-Manager-section">
        <div className="Opportunity-Manager-contain">
          <div className="Opportunity-Manager-contain-text">
            <h2>Maximize enrollments with Opportunity Manager</h2>
            <p>Capture multiple student interests under a single profile and simplify tracking, nurturing, and conversion with unique opportunity journeys from inquiry till enrollment, which means no duplicates,
               no missed upsells, just smarter conversions and maximum enrollments.</p>
          </div>
          <div className="Opportunity-Manager-contain-grid">
            <div className="Opportunity-Manager-contain-card">
              <p>Effortlessly capture and manage multiple interests of students</p>
            </div>
            <div className="Opportunity-Manager-contain-card">
              <p>Easily assign opportunities with clear ownership</p>
            </div>
            <div className="Opportunity-Manager-contain-card">
              <p>Track, nurture, and convert with a unique opportunity profile</p>
            </div>
            <div className="Opportunity-Manager-contain-card">
              <p>Create smart upsell and cross-sell logics</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
         <div className="Opportunity-Manager-section-img">
          <img src={OpportunityManager} alt="OpportunityManagerimg"/>
        </div>
      </section>

      {/* ecosystem Section */}
      <section className="ecosystem-section">
         <div className="ecosystem-section-img">
          <img src={ecosystem} alt="ecosystemimg"/>
        </div>
        <div className="ecosystem-contain">
          <div className="ecosystem-contain-text">
            <h2>Integrate seamlessly for a connected ecosystem</h2>
            <p>Easily integrate Meritto with your systems, creating a unified ecosystem. Whether it’s syncing student data, managing course information, or tracking payments, Meritto provides
               a comprehensive, hassle-free integration for a fully connected solution.</p>
          </div>
          <div className="ecosystem-contain-grid">
            <div className="EMI-payment-contain-card">
              <p>Integrate with LMS, ERPs, SIS, and more</p>
            </div>
            <div className="ecosystem-contain-card">
              <p>Streamline data flow with APIs and Connectors</p>
            </div>
          </div>
          <a href="">Know More &rarr;</a>
        </div>
      </section>

      {/* Vedio Section */}
      <section className="Vedio-section">
        <div className="Vedio-section-contain">
          <h2>Discover the power of Online Degree Programs in minutes!</h2>
          <p>Let our enrollment guru guide you through the ins and outs of an Online Degree Programs. 
            Get ready for a quick and easy ride to understand everything it has to offer!</p>
        </div>
        <div className="Vedio-section-frame">
          <iframe width="780" height="400" src="https://www.youtube.com/embed/fl0a8VGmotQ?si=70pc-LoiAbufVkED" 
          title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </section>

      {/* FAQ Section */}
     <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <p className="faq-subtitle">
        Get answers to frequently asked questions about Meritto’s CRM for Online Degree CRM.
      </p>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
          >
            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
               <span className="crm-faq-check">&#10003;</span>
              <span>{item.question}</span>
              <span className="icon">
                {activeIndex === index ? "-" : "+"}
              </span>
            </div>

            {activeIndex === index && (
              <div className="faq-answer">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
       <div className="crm-faq-footer">
            <span>Still Have questions?</span>
            <a href="/" className="crm-faq-email-btn">
              Email Us &rsaquo;
            </a>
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
}


export default OnlineDegreePage;