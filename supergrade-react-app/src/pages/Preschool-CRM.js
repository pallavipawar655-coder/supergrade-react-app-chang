import React, { useEffect, useState }  from "react";
import "./Preschool-CRM.css";
import Header from "../components/Header";
import {Lock, Home, CircleCheckBig, X, MessageCircle,Send} from "lucide-react";
import herologo from "../img/Supergrad-Logo.jpg";
import Inquiry from "../img/Parentinquiry.png";
import activity from "../img/Activity.png";
import student from "../img/student.png";
import MarketingFlow from "../img/Marketing-Flow.png";
import Admission from "../img/Admission.png";
import Centralized from "../img/Real-Time-Lead-Allocation-min.png";
import PaymentWorkflows from "../img/fee.png";
import GrowthTracking from "../img/GrowthTracking.png";
import EducationChatbot from "../img/Niaa.png";
import playschools from "../img/School-Flow-min.png";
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
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';  

function Preschoolcrm (){

  const testimonials = [
  {
    text: "UniApply really helped us in achieving our admission target...",
    author: "Mr. Sujeet Sharma - Management",
    sub: "Sanfort Preschool, Darya Ganj, Old Delhi",
    logo: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2022/07/stanfort-playschool.png"
  },
  {
    text: "This CRM improved our parent communication and admissions.",
    author: "Anita Verma - Director",
    sub: "Little Stars Preschool",
    logo: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2022/07/sixth-element.png"
  }
];
const [Index, setindex] = useState(0);
useEffect(() => {
  const interval = setInterval(() => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, 3000);

  return () => clearInterval(interval);
}, []);

   const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const faqData =[{
    question:"What is admission software for online courses?",
    answer :"Consider our Preschool CRM as your admissions superhero! Specifically crafted to tackle the ins and outs of the preschool admissions process, it offers a unified platform that boosts your admissions.It begins by consolidating inquiries from diverse sources like your website, social media, walk-ins, school connect programs, and emails. Depending on your internal divisions, these inquiries are allocated within your team to kickstart the nurturing process. Our CRM’s Marketing Tools help you communicate with potential parents across multiple channels such as SMS, email, and WhatsApp, based on their specific needs and their position in the admission journey. Post enrollment, our CRM also assists in streamlining your admission and tuition fee collection. But it doesn’t stop there! It equips all stakeholders with real-time, insightful reports to make strategic decisions. For instance, a counseling head can monitor the team’s overall productivity, while a marketing lead can access real-time ROI through campaign optimization reports, and more."
  },
{
  question:"How does Meritto automate the admissions process for preschools?",
  answer :"Meritto’s Preschool CRM automates the admissions process by replacing manual, fragmented workflows with a unified, AI-powered system that manages the entire student journey, from inquiry to enrollment.It begins with instant lead capture from websites, campaigns, walk-ins, or partners. Leads are then auto-qualified, segmented, and assigned to the right counselor, ensuring no opportunity is lost. Students move through a digital-first application process, where forms, documents, and fee payments are managed seamlessly.At every stage, Meritto drives conversions with personalized nudges and multi-channel communication across WhatsApp, SMS, email, and calls. Meanwhile, admissions teams gain real-time insights into applicant intent and stage progression, enabling them to focus on high-potential candidates while the system handles repetitive follow-ups.With integrated dashboards, ROI tracking, and automated reporting, institutions not only enroll faster but also scale smarter. In short, Meritto turns admissions into a streamlined, data-driven engine that boosts efficiency, engagement, and enrollment outcomes."
},
{
  question:"What makes Meritto’s Preschool CRM different from generic CRM software?",
  answer:"Meritto’s Preschool CRM is different from generic CRMs because it is designed around the unique needs of early education. From handling parent inquiries and automating enrollment workflows to managing fee schedules and parent communication, it gives preschools an all-in-one system. This ensures higher parent satisfaction, reduced administrative burden, and better visibility across centers, making it far superior to generic CRM tools."
},
{
  question:"Why do leading Preschools schools trust Meritto?",
  answer:"Preschools prefer Meritto because it reduces the operational burden of handling parent inquiries, enrollments, and fee collection. With multi-branch visibility, parent communication tools, and automated reminders, Meritto helps preschools focus on nurturing children while ensuring steady enrollment growth."
},
{
  question:"Can Meritto’s Preschool CRM integrate with learning management systems, payment gateways, and marketing tools?",
  answer :"Yes, Meritto’s Preschool CRM connects with digital payment gateways for hassle-free fee collection, parent engagement tools for regular updates, and marketing platforms for inquiry nurturing. These integrations simplify operations for preschools and enhance transparency for parents."
},
{
  question :"How does Meritto’s CRM use AI to improve preschool admissions?",
  answer:"Meritto’s AI-powered CRM centralizes inquiries and uses real-time lead signals to auto-allocate parent inquiries to the right counselor, based on school, location, past performance, or interest level. This intelligent matching reduces response time and ensures faster parent engagement."
},
{
  question :"Is ERP same as CRM for Preschools? Do I need both?",
  answer :"People tend to believe that ERP and CRM are similar in nature. Rather, both of them are very different in their role. CRM and ERP work hand in hand but, ERP comes into play when the role of CRM ends. CRM for Preschools and Play School streamlines the whole admission process and makes it seamless for you. It enables you to have a central repository for data of all your potential enquiries, tracking their conversion journey, end-to-end communication, mobile app tracking, real-time analysis with detailed reports, ultimately optimising ROI. On the other hand, ERP platform comes as a suite of options helping in managing student lifecycle such as managing their attendance, hostel, finances, library, and more."
},
{
  question :"Can this CRM only be used by Preschools?",
  answer :"Our CRM is a comprehensive admission management solution which can also be referred to as CRM for Day Care/ CRM for Baby Care/ CRM for Child Care. Daycare and childcare centres can use our CRM software for Preschools and streamline their enrollment process."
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
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text"> Crm Software For Preschools And Child Day Care</span>
          </div>

          <h1 className="hero-heading">
          Preschool CRM: One Platform to Scale Your Admissions
          </h1>

          <p className="hero-subheading">
           Unlock your preschool’s potential with India’s largest and best CRM for preschools. Attract and Engage parents all while providing them with a connected and personalized experience.
          </p>
          <div className="hero-grid-section">
            <div className="hero-card">
                <p><CircleCheckBig size={20} color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}}/>Inquiry to Enrollment Funneling</p>
            </div>
            <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}}/> Detailed Performance Reports</p>
            </div>
            <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}}/>360˚ Communication Suite</p>
            </div>
            <div className="hero-card">
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Grow your Admissions</p>
                </div>
          </div>
        </div>

        <div className="crm-hero-form-container">
          <div className="crm-hero-form-card">
            <h2>See our CRM for Preschool in Action</h2>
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

      {/* Engage and Enroll Section */}
      <section className="Engage-Enroll-Section">
        <div className="Engage-Enroll-Section-contain">
            <h2>A Unified CRM for Preschools to Attract, Engage and Enroll</h2>
            <p className="Engage-Enroll-Section-contain-para1">Reimagine the efficiency of your preschool with Meritto’s Customer Relationship Management (CRM) solution for Preschools. Move away from handling multiple systems and navigating siloed teams, which cause escalating costs, 
                limited visibility, and stunted growth, compromising the parent experience.</p>
            <p className="Engage-Enroll-Section-contain-para2">Meritto’s one-stop admissions platform provides an all-in-one solution, streamlining everything from inquiry to enrollment. It’s where you could achieve seamless team collaboration across all your schools, foster relationships with parents through tailored communication,
                 generate comprehensive marketing reports for optimized ROI, and facilitate a variety of payment options.</p>
            <div className="Engage-Enroll-grid1">
                <p ><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Inquiry Centralization</p>
                <p className="p2"><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Dynamic Inquiry Allocation</p>
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />360° Communication & Nurturing</p>
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Unified Parent Admission Portal</p>
            </div>
            <div className="Engage-Enroll-grid2">
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />School Wise Visibility</p>
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Advanced Reports & Analytics</p>
                <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />Inbuilt Payment Collection Platform</p>
            </div>
        </div>
      </section>

       {/* Parent Inquiries */}
       <section className="Parent-Inquiries-section">
        <div className="Parent-Inquiries-container">
          <span>CRM for Preschools » Lead Management</span>
          <h2>Centralize Parent Inquiries</h2>
          <p>Centralize, manage, and distribute your incoming parent inquiries across different sources in a unified platform. Eliminate lead duplication completely through primary, secondary and tertiary source attribution and empower your teams to easily monitor the lead source performances, optimize lead nurturing workflows and drive seamless admission, 
            without having to rely on traditional preschool ERPs or third party point solutions.</p>
            <a href="">CRM for Preschools &rarr;</a>
        </div>
        <div className="Parent-Inquiries-img-container">
          <img src={Inquiry} alt=" ParentInquiries"/>
        </div>
       </section>

       {/* Inquiry Nurturing */}
       <section className="Inquiry-Nurturing-section">
        <div className="Inquiry-Nurturing-container">
          <span>CRM for Preschools » Inquiry Nurturing</span>
          <h2>Inquiry Nurturing, redefined</h2>
          <p>Channelize your team’s nurturing efforts with a complete one view parent profile. View conversation history along with a detailed activity timeline to engage better. 
            Nurture the interested parents via calls, SMS, WhatsApp and Emails with just a single click.</p>
            <a href="">Lead Nurturing for Preschools  &rarr;</a>
        </div>
        <div className="Inquiry-Nurturing-img-container">
          <img src={activity} alt=" ParentInquiries"/>
        </div>
       </section>

      {/* 360° Communication */}
       <section className="Communication-section">
        <div className="Communication-container">
          <span>CRM for Preschools » Effective Communication</span>
          <h2>360° Communication</h2>
          <p>Interact and engage with parents through marketing tools to track and measure campaigns for admission. 
            Release bulk communication to parents through SMS, WhatsApp and Emails in just a few clicks.</p>
            <a href="">Learn more about 360˚ Communication &rarr;</a>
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
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Engage one-on-one with <a href="">WhatsApp Live Chat</a></p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Get <a href="">real-time notifications</a> on critical student actions</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Scale outreach with <a href="">voice broadcast campaigns</a></p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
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

       {/* Automation Flows section */}
       <section className="Automation-Flows-section">
        <div className="Automation-Flows-container">
          <span>GROW YOUR CONVERSIONS</span>
          <h2>Create Powerful Automation Flows & run your conversions on Auto Pilot</h2>
          <p>Optimize your inquiry to application to enrollment rate by analysing parent’s interests & tracking their decision-making process. Create powerful Marketing Automation workflows to nurture each parent based on their current stage in the admission journey. Intelligent nudges help you automate daily tasks by 
            automatically nudging the parent’s to the next step, even while your team is on leave.</p>
            <div className="Automation-Flows-container-grid">
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Drip Marketing Workflows</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Automated Student Journey</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Hyper Personalized Communication</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                In Depth Analytics</p>
            </div>
            <a href="">Know more &rarr;</a>
        </div>
        <div className="Automation-Flows-img">
          <img src={MarketingFlow} alt="Marketing-flow"/>
        </div>
       </section>

       {/* Admission dashboard Section */}
       <section className="Admission-dashboard-Section">
        <div className="Admission-dashboard-container">
          <span>ROBUST REPORTING ENGINE</span>
          <h2>Get in depth visibility in real time</h2>
          <p>360° Visibility with insight-driven Dashboards. Stay on top of your school wise performance with robust Reports & Analytics. Identify the best performing channels, 
            star performers in your team, the bottlenecks, and take strategic calls in real time.</p>
            <div className="Admission-dashboard-container-grid" >
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Centralized School Wise Reports</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Track Admission Counselor Performance</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                100+ Advanced Dashlets</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Marketing ROI Optimization Dashboard</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Drag & Drop Report Builder</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Finance Dashboard</p>
            </div>
            <a href="">Know more &rarr;</a>
        </div>
        <div className="Admission-dashboard-Section-img">
          <img src={Admission} alt="AdmissionDashboard"/>
        </div>
       </section>

        {/* Centralized CRM dashboard Section */}
       <section className=" Centralized-CRM-Section">
        <div className="Centralized-CRM-container">
          <span>SEAMLESS INQUIRY ALLOCATION</span>
          <h2>Dynamically Allocate Inquiries to and within Schools</h2>
          <p>Assign right students to the right admissions counselors based on signals and their interest area – either in a round robin manner or dynamically, based on your preferred custom logic. This can be done manually or completely automated at both, school level or group level. Whether you have school wise nurturing teams or a centralized group level nurturing team, automatically allocate all incoming teams as per your requirements with the drag and drop allocation logic builder. Intelligent nudges built into the platform 
            decrease your response time and ensures that your team intervenes, at the right time!</p>
            <a href="">Explore Inquiry Allocation &rarr;</a>
            <div className="Centralized-CRM-container-grid" >
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Real Time Dynamic Inquiry Allocation</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
             Custom Logics based on signals/interest</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Decreased Response Time</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Real Time Reports & Analytics</p>
            </div>
        </div>
        <div className="Centralized-CRM-Section-img">
          <img src={Centralized} alt="CentralizedDashboard"/>
        </div>
       </section>

       {/* Payment Workflows Section */}
       <section className="Payment-Workflows-Section">
        <div className="Payment-Workflows-container">
          <span>UNIFIED PAYMENT STACK</span>
          <h2>Create Powerful Payment Workflows</h2>
          <p>Create conditional payment workflows right from the inbuilt payment manager and collect any type of fee within seconds. Configure discounts, create simplified payment plans, 
            and launch new programs/offerings in just a few clicks.</p>
            <div className="Payment-Workflows-container-grid" >
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Conditional Workflow Builder</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
               Instant Financing (No Cost and Interest based EMIs)</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Multiple Payment Modes</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
              One View Reconciliation Dashboard</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
                Automated Receipt/Invoicing</p>
              <p><CircleCheckBig size={20}  color="#e366f4" style={{position:"relative", right:"5px", top:"5px", fontWeight:"600"}} />
               Finance Dashboard</p>
            </div>
            <a href="">Explore Collexo  &rarr;</a>
        </div>
        <div className="Payment-Workflows-Section-img">
          <img src={PaymentWorkflows} alt="PaymentWorkflowsDashboard"/>
        </div>
       </section>

        {/* Growth Tracking */}
       <section className="Growth-Tracking-section">
        <div className="Growth-Tracking-container">
          <span>CRM for Preschools » Reports & Insights</span>
          <h2>Growth Tracking</h2>
          <p>Real Time Trends, Reports, and Analytics help you take decisive actions with a Comprehensive One-View Dashboard with
             configurable dashlets. Get a complete picture of your ongoing admission cycle.</p>
            <a href="">Track Overall Performance  &rarr;</a>
        </div>
        <div className="Growth-Tracking-img-container">
          <img src={GrowthTracking} alt=" Growth-Tracking"/>
        </div>
       </section>

        {/*  Education Chatbot */}
       <section className=" Education-Chatbot-section">
        <div className=" Education-Chatbot-container">
          <span>Admission Software For Online Courses » Student Verification</span>
          <h2>Niaa – The Education Chatbot</h2>
          <p>Connect 24*7 with Niaa, our AI-based chatbot. It can be integrated across web, WhatsApp & FB to help 
            build applications, optimize ROI in real-time and drive admissions seamlessly.</p>
            <a href="">Learn more about Education Chatbot  &rarr;</a>
        </div>
        <div className="Education-Chatbot-img-container">
          <img src={ EducationChatbot} alt="  Education Chatbot"/>
        </div>
       </section>
       {/* Attract & Engage  */}
       <section className="Attract-Engage-section">
        <div className="Attract-Engage-container">
          <span>CRM for Preschools » Mobile App</span>
          <h2>Attract & Engage on the Go!</h2>
          <p>Whether your counselors are working from home, on the ground, at events or on campus, everything they need to do to contextually engage candidates is just a tap away. From accessing and updating leads, making calls, adding voice notes or follow-ups to tracking visits and sending emails, SMS or WhatsApp in a single 
            click — your counselors can do all that and much more with the Meritto Mobile App.</p>
            <a href="">Learn More about Meritto Mobile App &rarr;</a>
        </div>
        <div className="Attract-Engage-img-container">
          <img src={GrowthTracking} alt=" Growth-Tracking"/>
        </div>
       </section>

       {/* playschools dashboard Section */}
       <section className=" playschools-Section">
        <div className="playschools-container">
          <span>THE POWER OF ONE</span>
          <h2>Unlock the potential of your group of preschools/playschools!</h2>
          <p>The biggest challenge that a chain or a group of preschools/playschools face is that there is limited to no visibility of the potential and brand equity of each school. Each school operates in its own silo and uses point solutions to manage the admissions. As an owner or part of the management team, it becomes very difficult to analyze trends and insights, understand which school is performing well and which needs a boost. With a unified platform, Meritto enables you to take greater control. Get complete visibility with real time actionable
             reports and insights, analyse parent’s profile across schools and scale your enrolments.</p>
        </div>
        <div className="playschools-Section-img">
          <img src={playschools} alt="playschoolsDashboard"/>
        </div>
         <div className="playschools-container-grid" >
              <p><span style={{color:"black", fontWeight:"600"}}>Real Time Visibility of each school</span> <br></br>with complete inquiry to enrollment funnel mapping.</p>
              <p><span style={{color:"black", fontWeight:"600"}}>Take Corrective Measureson run time </span><br></br> know what is working and what is not with scorecards.</p>
              <p><span style={{color:"black", fontWeight:"600"}}>Empower your teamsto convert more </span><br></br> with parent sentiment analysis and potential mapping in just a few clicks.</p>
              <p><span style={{color:"black", fontWeight:"600"}}>Exponentiate your opportunities</span><br></br> by getting discovered by parents exploring schools in your area.</p>
            </div>
       </section>

       {/* Slider Section */}
        <div className="testimonial-section">
      <div className="testimonial-container">
        <div
          className="slider"
          style={{ transform: `translateX(-${Index * 100}%)` }}
        >
          {testimonials.map((item, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-content">
                <h2>{item.text}</h2>
                <p className="author">
                  {item.author}<br />
                  <span>{item.sub}</span>
                </p>
              </div>

              <div className="testimonial-logo">
                <img src={item.logo} alt="logo" />
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="dots">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === Index ? "active" : ""}`}
              onClick={() => setindex(i)}
            ></span>
          ))}
        </div>

      </div>
    </div>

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
            <h2>See Meritto' Preschool CRM in action</h2>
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

      {/* Footer Section */}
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
              loading="lazy" style={{width:"35px" , height:"35px"}}/>
                </a>
              <a href="https://www.instagram.com/?hl=en" aria-label="Instagram"><img
              src={insta}
              alt="Instagram"
              className="crm-footer-social-icon"
              loading="lazy" style={{width:"35px" , height:"35px"}}/>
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
                <X size={20} />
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
                <Send size={18} />
              </button>
            </form>
          </div>
        )}
        <button 
          className="crm-chat-toggle-btn" 
          onClick={toggleChat}
          aria-label={isChatOpen ? "Close chat" : "Open chat"}
        >
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
          {!isChatOpen && <span className="crm-chat-notification">1</span>}
        </button>
      </div>





        </div>
    );
}

export default Preschoolcrm;