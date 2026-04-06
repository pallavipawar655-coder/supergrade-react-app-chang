import React, { useEffect, useState }  from "react";
import "./HigherEducation.css";
import Header from "../components/Header";
import Footer from '../components/Footer';
import {Lock, Home, CircleCheckBig, X, MessageCircle,Send, MonitorStop, UsersRound, ScrollText, Pointer, Video, IdCard, Route, NotebookPenIcon, ChartNetwork, MonitorCloud, FolderUp} from "lucide-react";
import herologo from "../img/Supergrad-Logo.jpg";
import student from "../img/student.png";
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
import CRM from "../img/CRM-Funnel-Updated-02-1.png";
import Lead from "../img/Lead.png";
import LeadTeam from "../img/Dynamic.png";
import Admission from "../img/transform-your-admission-1.png";
import AdmissionSoftware  from "../img/Software.png";
import PostApplication from "../img/Post Application.png";
import Flow from "../img/Flow.png";
import Platform from "../img/platform.png";
import  EMIpayment  from  "../img/EMIpayment.png";
import Reportbuilder from "../img/Report.png";
import ReportBuilder from "../img/Report Builder.png";
import Benchmarking from "../img/Benchmarking.png";
import MobileApp from "../img/Mobile App.png"; 

function HigherEducation(){


   const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const faqData =[{
    question:"What is an Higher Education CRM?",
    answer :"CRM for higher education is specifically designed and built for educational institutes to understand the nitty-gritty of the admission process. It provides a centralised platform to empower your teams to scale admissions systematically and enhance your brand discovery.It starts with streamlining and centralising enquiries across multiple sources like website, social media, walk-ins, school connect programs, e-mails etc. Now, since your leads are centralised, via our CRM for Higher Education institutes, you can allocate them to different teams in real-time based on any number of logic, be it on the basis of their course, language, interest areas, and more. Another avenue where CRM for colleges & universities shines is strategic and personalised nurturing of leads. Tools like real-time drip marketing workflows help you reach out to your prospects across channels (email, SMS, WhatsApp etc.) based on the student behaviour or their place in the overall journey. Post enrolment, you can also streamline your admission and tuition fee.  Also, it empowers all stakeholders with real-time insightful reports to take strategic calls. For example, the head of counseling will get to see the overall productivity of their team or a marketing head will have access to real-time ROI through campaign optimization reports, and more."
  },
{
  question:"How does Meritto automate the enrollment process for higher education institutions?",
  answer :"Meritto’s Higher education CRM automates the admissions process by replacing manual, fragmented workflows with a unified, AI-powered system that manages the entire student journey, from inquiry to enrollment.It begins with instant lead capture from websites, campaigns, walk-ins, or partners. Leads are then auto-qualified, segmented, and assigned to the right counselor, ensuring no opportunity is lost. Students move through a digital-first application process, where forms, documents, and fee payments are managed seamlessly.At every stage, Meritto drives conversions with personalized nudges and multi-channel communication across WhatsApp, SMS, email, and calls. Meanwhile, admissions teams gain real-time insights into applicant intent and stage progression, enabling them to focus on high-potential candidates while the system handles repetitive follow-ups.With integrated dashboards, ROI tracking, and automated reporting, institutions not only enroll faster but also scale smarter. In short, Meritto turns admissions into a streamlined, data-driven engine that boosts efficiency, engagement, and enrollment outcomes."
},
{
  question:"What makes Meritto’s Study Abroad CRM different from generic CRM software?",
  answer:"For study abroad consultants, Meritto’s CRM is unique because it is purpose-built for global student recruitment. While generic CRMs track contacts, Meritto manages student inquiries, visa and university applications, document submissions, and partner performance. By combining applicant insights with automated communication, consultants can work faster, maintain transparency, and grow their student pipeline globally, making it far more effective than any generic solution."
},
{
  question:"What makes Meritto’s Higher Education CRM different from generic CRM software?",
  answer:"Meritto’s Higher Education CRM is tailored for universities, unlike generic CRMs that lack depth for complex admissions. It manages end-to-end application lifecycles, integrates with channel partners, ensures compliance, and delivers deep applicant insights. With features like automated nurturing, fee management, and real-time dashboards, higher education institutions can simplify large-scale admissions, improve counselor efficiency, and maximize enrollments far beyond what generic CRMs can achieve."
},
{
  question:"Why do leading higher education institutions trust Meritto?",
  answer :"Higher education institutions rely on Meritto because it is built to handle complex, multi-program admissions at scale. With application lifecycle management, channel partner integration, compliance tracking, and deep applicant insights, Meritto ensures universities deliver seamless enrollment journeys while boosting conversions."
},
{
  question :"Can Meritto Higher Education CRM integrate with learning management systems, payment gateways, and marketing tools?",
  answer:"Yes. Meritto’s Higher Education CRM integrates with learning management systems, digital payment gateways, application portals, and marketing platforms. These integrations ensure universities can manage everything, from applications and tuition fees to communication and compliance, on a unified system."
},
{
  question :"How is a Higher Education CRM Software different from a Sales CRM?",
  answer :"A Sales CRM is a horizontal platform for multiple industries, ranging from e-commerce, Banking, Real-Estate, Marketplaces, Loans, Insurance, and more. However, to cater all the use cases faced by an educational institution, they require a CRM specifically built on a thorough understanding of how the education industry functions."
},
{
  question :"How does Meritto’s AI engine streamlines the enrollment journey for online programs?",
  answer :"Meritto’s AI-powered workflows analyze student behavior and lead activity to prioritize follow-ups, personalize communication, and nudge students toward enrollment. From first inquiry to final payment, AI ensures every action is context-aware and timed to maximize conversion opportunities."
},
{
  question :"How to get started with Meritto’s CRM for Preschools?",
  answer :"To request a demo for CRM for Preschools , you can click on the button mentioned above. You can also give us a call at +91-7303393210 or send us a mail at: connect@merrito.com"
}
];

const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  }
  
  const images= [
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-1.png",
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-2.png",
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-3.png",
    "https://www.meritto.com/wp-content/uploads/2025/04/modern-engagement-tools-4.png"
  ];

  const [index, setIndex] = useState(0);

   useEffect (()=>{
    const interval = setInterval(()=>{
      setIndex((prev)=>(prev+1)%images.length);
    },10000);

    return()=>clearInterval(interval);
  },[]);

  const nextSlide=()=>{
    setIndex((prev)=>(prev+1)%images.length);
  };

  const prevSlide = ()=>{
    setIndex((prev)=>prev===0 ? images.length - 1: prev-1);
  };


    const logos = [
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/02/Coursera.png",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/09/srm-logo.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/aadha.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/mit.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/11/gmac-by-namt-logo.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/VMC-Classes.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2022/07/XLRI.png",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/02/physics-wallah.png",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/09/Asia-Pacific-University-APU.png",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/bits.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/orchid.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/dibber.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/iimb.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/09/American-University-in-th-Emirates.png",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/kalinga-institue.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/ashoka-university.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/lpu.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/SPJIMR.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/mid.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/imi.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/shiv-nadar.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/sliit-uni.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/plaksha.jpg",
        "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/12/woxsen.jpg"
    ];


    return(
        <div>
             <Header />

       {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text"> Crm For Higher Education Colleges Universities</span>
          </div>

          <h1 className="hero-heading">
          Higher Education CRM
          </h1>

          <p className="hero-subheading">
           Transform the way you Attract, Engage, and Enroll students with India’s largest Enrollment Automation Platform for Higher Education.
          </p>
          <div className="hero-grid-section">
            <div className="hero-card">
                <p><CircleCheckBig size={20} color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}}/>Inquiry to Enrollment Funneling</p>
            </div>
            <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}}/> Automate & Track Student Journey</p>
            </div>
            <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}}/>360˚ Communication Suite</p>
            </div>
            <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Marketing ROI Optimization</p>
              </div>
             <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Advance Reports & Analytics Engine</p>
                </div>
              <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Inbuilt Payment & Financing Platform</p>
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

      {/* Trusted brands */}
      <section className="trusted-brands-section">
        <div className="trusted-brands-container">
            <h2>Trusted & ❤️ by educational organizations across spectrums</h2>
        </div>
        <div className="logos-grid">
          {logos.map((logo,index)=>(
            <div key={index} className="logo-item">
                <img src={logo} alt="logo"/>
             </div>
          ))}
        </div>
      </section>

      {/*  Admission CRM Section */}
      <section className=" Admission-CRM-Section">
        <div className="Admission-CRM-Section-contain">
            <h2>Embrace Enrollment Growth with Meritto’s Higher Education Admission CRM</h2>
            <p className="Admission-CRM-Section-contain-para1">Leading higher education institutions are turning to Meritto to revolutionize their traditionally disjointed admissions processes. The fragmented nature of old methods often leads to a systemic disconnect among stakeholders, inefficiencies, assumption-driven decision making, 
              poor conversion rates, and a sub-par experience for potential students.</p>
            <p className="Admission-CRM-Section-contain-para2">Meritto is a game-changer, transforming admissions into a unified and streamlined operation. With features enabling the centralization of all inquiries, automated application processing, customizable post-application procedures, and a swift enrollment with an integrated unified payment solution, Meritto brings your teams onto a single platform. It not only boosts efficiency but also enhances the 
              candidate’s journey, paving the way for the future of higher education admissions.</p>
           <div className="Admission-CRM-Section-img">
            <img src={CRM} alt="Admission-CRM-Sectionimg"/>
           </div>
        </div>
      </section>

       {/* Lead Leakage Section */}
       <section className="Lead-Leakage-section">
        <div className="Lead-Leakage-container">
          <span>CRM for Higher Education » Lead Centralization</span>
          <h2>Ensure Zero Lead Leakage</h2>
          <p>Centralize, manage, and distribute your incoming inquiries across different channels – online,
             offline, walk-ins, digital agencies, social media on a unified platform. Eliminate lead duplication completely through
              primary, secondary and tertiary source attribution and empower your teams to easily monitor the lead source performances, optimize lead nurturing workflows and enroll more students, without having to rely on traditional sales CRMs or third party point solutions.</p>
              <div className="Lead-Leakage-container-grid">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  No manual data exchanges</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Real Time Source Tracking</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Complete Visibility and Control</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Quality Lead Flow Algorithms</p>
              </div>
            <a href="">Learn more about Lead Management System for Universities &rarr;</a>
        </div>
        <div className="Lead-Leakage-img-container">
          <img src={Lead} alt="Lead-Leakage"/>
        </div>
       </section>

       {/* Lead Team Section*/}
       <section className="Lead-Team-section">
        <div className="Lead-Team-container">
          <span>CRM for Higher Education » Lead Allocation</span>
          <h2>Dynamically Allocate incoming leads to your team</h2>
          <p>Ensure no missed opportunities by automating lead distribution to counselors/sales agents: either in a round robin manner or dynamically, based on your preferred custom logic. Automate your leads to be assigned based on location, course requirements, and preferred language. The inbuilt AI judges the intent of the lead
             and nudges your team to intervene, at the right time!</p>
             <div className="Lead-Team-container-grid">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Real Time Dynamic Lead Allocation</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Custom Business Logics based on signals/interest</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Decreased Response Time</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  One View Lead Profile</p>
              </div>
            <a href="">Learn more about Lead Allocation and Nurturing &rarr;</a>
        </div>
        <div className="Lead-Team-img-container">
          <img src={LeadTeam} alt=" LeadTeam"/>
        </div>
       </section>

      {/* 360° Communication */}
       <section className="Communication-section">
        <div className="Communication-container">
          <span>Admission Software for Higher Education » Communication</span>
          <h2>Ensure 360° engagement with Unified Communication Suite</h2>
          <p>With Meritto’s Unified Communication Suite, you can communicate effectively across multiple channels to ensure
             personalized engagement with your students from inquiry to enrollment.</p>
              <div className="Communication-container-grid">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Email, SMS Templates</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                 <a href="">WhatsApp Business API</a></p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Remarketing Connectors</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                 <a href=""> Purpose-built Education Chatbot</a></p>
              </div>
            <a href="">Download Unified Communication Suite Insights  &rarr;</a>
        </div>
        <div className="Communication-img-container">
          <img src={student} alt=" ParentInquiries"/>
        </div>
       </section>

       {/* Modern Engagement */}
       <section className="Modern-Engagement-section">
        <div className="Modern-Engagement-container">
          <h2>Boost conversions with Modern Engagement Tools</h2>
          <p>Connect, communicate, and convert more with a powerful set of innovative 
            solutions to boost student engagement and drive enrollment growth.</p>
            <div className="Modern-Engagement-container-grid">
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Engage one-on-one with <a href="">WhatsApp Live Chat</a></p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Get <a href="">real-time notifications</a> on critical student actions</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Scale outreach with <a href="">voice broadcast campaigns</a></p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Provide <a href="">24/7 support</a> to prospective students</p>
            </div>
            <a href="">Know More  &rarr;</a>
        </div>
        <div className="Modern-Engagement-img-container">
          <img src={images[index]} alt=" ParentInquiries"/>

          <button className="prev" onClick={prevSlide}>&lt;</button>
          <button className="next" onClick={nextSlide}>&gt;</button>

           <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
        </div>
       </section>

       {/* Admission dashboard Section */}
       <section className="Admission-dashboard-Section">
        <div className="Admission-dashboard-container">
          <span>STUDENT ADMISSION PORTAL</span>
          <h2>One Unified Platform for Students</h2>
          <p>Empower your candidates to keep a track of their end-to-end journey with a highly configurable centralized dashboard. Improve student experience and increase retention at every step with a 
            single view dashboard to apply, track, communicate, and purchase more courses.</p>
            <div className="Admission-dashboard-container-grid" >
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
               Single Login for Multiple Courses</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Advanced Query Management System</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
              Real Time Application Status</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
              Instant Notification</p>
            </div>
            <a href="">Explore Student Enrollment Portal&rarr;</a>
        </div>
        <div className="Admission-dashboard-Section-img">
          <img src={Admission} alt="AdmissionDashboard"/>
        </div>
       </section>

       {/* Admission Software Section */}
       <section className="Admission-Software-section">
        <div className="Admission-Software-container">
          <span>Admission Software for Higher Education » Application Automation</span>
          <h2>Provide a delightful form filling experience</h2>
          <p>Create advanced, feature-rich application forms within minutes to provide your prospective students with an interactive experience they will remember. From managing end-to-end applicant journeys to quick processing of payments and refunds, from instantly resolving queries to track aggregated progress of applicants, the Application Automation platform empowers you 
            and your teams to manage your applications better than before!</p>
            <a href=""> Learn More about Application Automation  &rarr;</a>
        </div>
        <div className="Admission-Software-img-container">
          <img src={AdmissionSoftware } alt=" AdmissionSoftware "/>
        </div>
       </section>

       {/* Grid Section */}
       <section className="Grid-Section ">
        <div className="Grid-Section-container ">
          <div className="Grid-Section-card">
            <span><Pointer size={50} color="#3b82f6"/></span>
            <p>Drag & Drop Form Builder</p>
          </div>
          <div className="Grid-Section-card">
            <span><MonitorStop size={50} color="#e5cb3a"/></span>
            <p>One View Application Manager</p>
          </div>
          <div className="Grid-Section-card">
            <span><UsersRound size={50} color="#e5cb3a"/></span>
            <p>Advanced Query Management System</p>
          </div>
          <div className="Grid-Section-card">
            <span><ScrollText size={50} color="#3b82f6"/></span>
            <p>Real Time Reports & Analytics Engine</p>
          </div>
        </div>
       </section>

       {/* Post Application section */}
       <section className="Post-Application-section">
        <div className="Post-Application-container">
          <span>Admission Software for Higher Education » Post Application Automation</span>
          <h2>Conduct your Post Application Processes with ease!</h2>
          <p>From conducting GD-WAT-PI processes online to evaluating and shortlisting candidates, from automating short list and merit list generation process to integrating your exam vendors, from declaring online results to managing admission fee payments and refunds, this platform helps you optimize your team bandwidths, improve your institution’s brand reputation and drive quality admissions on a unified platform. 
            Enable/Disable workflows as per the requirements and watch it unfold on the Student Portal in real time.</p>
            <a href="">Learn more about Virtual Post Application Platform  &rarr;</a>
        </div>
        <div className="Post-Application-img-container">
          <img src={PostApplication} alt=" Post Application"/>
        </div>
       </section>

        {/* Grid Section */}
       <section className="Grid-Section ">
        <div className="Grid-Section-container ">
          <div className="Grid-Section-card">
            <span><Video size={50} color="#3b82f6"/></span>
            <p>Online Interviews & Meetings</p>
          </div>
          <div className="Grid-Section-card">
            <span><IdCard size={50} color="#e83e8c"/></span>
            <p>Shortlist & Meritlist Generator</p>
          </div>
          <div className="Grid-Section-card">
            <span><NotebookPenIcon size={50} color="#2ccaa2"/></span>
            <p>Assessment Connectors</p>
          </div>
          <div className="Grid-Section-card">
            <span><Route size={50} color="#3b82f6"/></span>
            <p>Conditional Workflow Builders</p>
          </div>
        </div>
       </section>

        {/*Automation Workflows Section */}
       <section className=" Automation-Workflows-Section">
        <div className="Automation-Workflows-container">
          <span>THE POWER OF ONE</span>
          <h2>Run your Admissions on Auto Pilot with Powerful Automation Workflows</h2>
          <p>Optimize your inquiry to enrollment rate by analyzing student’s interests & tracking their decision-making process. Create powerful Marketing Automation workflows to nurture each student based on their current stage in the admission journey. Intelligent nudges help you automate daily tasks by 
            automatically nudging the students to the next step, even while your team is on leave.</p>
             <div className="Automation-Workflows-container-grid" >
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             Drip Marketing Workflows</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Hyper Personalized Communication</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
              Fully Automated Process</p>
              <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
              In Depth Analytics</p>
            </div>
            <a href="">Know more &rarr;</a>
           
        </div>
        <div className="Automation-Workflows-Section-img">
          <img src={Flow} alt="Automation-Workflows"/>
        </div>
       </section>

        {/* payment platform */}
       <section className="payment-platform-section">
        <div className="payment-platform-container">
          <h2>Simplify fee management with an in-built payment platform</h2>
          <p>Whether it’s automating fee collection and settlements, offering multiple payment options, collecting fees upfront, 
            optimizing cash flow, or parent communication, it covers everything.</p>
              <div className="payment-platform-container-grid">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Collect fees through multiple payment modes</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                 Auto-debit fees on due dates</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                 Access a comprehensive financial dashboard</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                 Simplify reconciliation and settlements</p>
              </div>
            <a href="">Know more &rarr;</a>
        </div>
        <div className="payment-platform-img-container">
          <img src={Platform} alt=" payment-platform"/>
        </div>
       </section>

        {/*  EMI payment Section*/}
       <section className=" EMI-payment-section">
        <div className=" EMI-payment-container">
          <span>CRM for Higher Education » Financing</span>
          <h2>Offer flexible EMI payment options</h2>
          <p>Eliminate the financial barriers for students and parents by enabling them to pay fees through short-term EMIs. And collect the upfront fee on day 1
             from our loan partners, ensuring financial stability for your organization.</p>
              <div className=" EMI-payment-container-grid">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Secure the full fee upfront</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
              Boost enrollment and retain students</p>
              </div>
            <a href="">Know More &rarr;</a>
        </div>
        <div className=" EMI-payment-img-container">
          <img src={ EMIpayment } alt="EMI payment "/>
        </div>
       </section>


       {/* Admissions Health Section */}
       <section className="Admissions-Health-Section">
        <div className="Admissions-Health-container">
          <span>ROBUST REPORTING ENGINE</span>
          <h2>Get a Bird’s Eye View of your Admissions Health</h2>
          <p>360° Visibility with insight-driven Dashboards. Stay on top of your performance with robust Reports & Analytics. Identify the best performing courses,
             the bottlenecks, and take strategic calls in real time.</p>
             <div className="Admissions-Health-container-grid">
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                  Rea Time Health Score cardt</p>
                <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             100+ Advanced Dashlets</p>
             <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             Counselor Productivity Reports</p>
             <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             Drag-n-Drop Report Builder</p>
             <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             Marketing ROI Dashboard</p>
             <p><CircleCheckBig size={20}  color="#639bf4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             Inquiry to Enrollment Funnel Visibility</p>
              </div>
            <a href="">Explore Reports & Analytics for Higher Education &rarr;</a>
        </div>
        <div className="Admissions-Health-Section-img">
          <img src={Reportbuilder} alt="Admissions-Health"/>
        </div>
       </section>

        {/* Report Builder*/}
       <section className="Report-Builder-section">
        <div className="Report-Builder-container">
          <span>CRM for Higher Education » Report Builder</span>
          <h2>Create your own Reports</h2>
          <p>Meritto Report Builder allows you to create customized reports in just a click.
             Drag and Drop metrics, define multiple level dependencies, apply key filters, and visualize your data like never before.</p>
          <p>Create Pivot style of reports like Program and Source Wise Performance Analysis, Course and Locality 
            Wise Analysis, Source Wise Pipeline and more.</p>
        </div>
        <div className="Report-Builder-img-container">
          <img src={ReportBuilder} alt="Report Builder"/>
        </div>
       </section>

        {/*  Benchmarking Section*/}
       <section className=" Benchmarking-section">
        <div className="Benchmarking-container">
          <span>CRM for Higher Education » Growth Tracking</span>
          <h2>Comparitive Benchmarking</h2>
          <p>Benchmark your year on year performance with Real Time Benchmarking Dashboards. Track the aggregated progress – total leads received, total applications completed, total payments pending of all the courses. Get insights on 
            what courses are performing the best and where you need the additional push.</p>
            <p>Compare trends and numbers over time to enable enhanced strategic planning and improved efficient 
              options to adapt and reflect on realities and needs.</p>
        </div>
        <div className="Benchmarking-img-container">
          <img src={Benchmarking} alt="Benchmarking"/>
        </div>
       </section>

        {/* Grid Section */}
       <section className="Grid-Section ">
        <div className="Grid-Section-container ">
          <div className="Grid-Section-card">
            <span><ChartNetwork size={50} color="#e83e8c"/></span>
            <p>Marketing ROI Performance</p>
          </div>
          <div className="Grid-Section-card">
            <span><MonitorCloud size={50} color="#e83e8c"/></span>
            <p>Student Quality Index (SQI)</p>
          </div>
          <div className="Grid-Section-card">
            <span><UsersRound size={50} color="#b091e2"/></span>
            <p>Publisher Benchmarking</p>
          </div>
          <div className="Grid-Section-card">
            <span><FolderUp size={50} color="#0f9d57"/></span>
            <p>Real Time Traffic Dashboard</p>
          </div>
        </div>
       </section>


       {/* Attract & Engage  */}
       <section className="Attract-Engage-section">
        <div className="Attract-Engage-container">
          <span>CRM for Higher Education » Mobile App</span>
          <h2>Manage your Admissions, on the go!</h2>
          <p>Whether your counsellors are working from home, on the ground, at events or on campus, everything they need to do to 
            contextually engage candidates is just a tap away.</p>
            <p>From accessing and updating leads, making calls, adding voice notes or follow-ups to tracking visits and sending emails, SMS or WhatsApp in a single click — your
               counsellors can do all that and much more with the Meritto Mobile App.</p>
            <a href="">Learn more about Admissions on the Go  &rarr;</a>
        </div>
        <div className="Attract-Engage-img-container">
          <img src={MobileApp} alt=" Mobile App"/>
        </div>
       </section>

       {/* Video Section */}
       <section className="Video-Section">
        <div className="Video-Section-container">
          <h2>Still unsure about how Meritto’s Higher Education CRM can empower you?</h2>
          <p>Then watch this quick video to find out more, in just a few minutes. And don’t miss out on exploring our 
            <a href="">modern engagement suite</a>,
            purpose-built to boost your student engagement and drive enrollment growth.</p>

            <div className="video-container">
  <iframe
    src="https://player.vimeo.com/video/1041078321?h=f87c6301d1"
    title="Vimeo video"
    frameBorder="0"
    allow="autoplay; fullscreen; picture-in-picture"
    allowFullScreen
  ></iframe>
</div>
        </div>
       </section>
       {/* FAQ Section */}
     <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <p className="faq-subtitle">
        Get answers to frequently asked questions about Meritto’s Crm Software For Preschools And Child Day Care.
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
            <h2>See Meritto's Higher Education CRM in action</h2>
            <p>
             Know how you could equip your teams to be more productive with our purpose-built solution and grow your enrollments like never before.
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
export default HigherEducation;
// Webpack trigger