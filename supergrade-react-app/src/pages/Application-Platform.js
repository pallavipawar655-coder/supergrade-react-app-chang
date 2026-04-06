import React, { useState, useRef } from 'react';
import './Application-Platform.css';
import { ClockArrowUp, FileCheck, FileTerminalIcon,MessageSquareMore, FileUser, FolderCog, FolderUp, HandCoins, Home, Lock, MapPinned, Monitor, Pointer, TrendingUp, Wallet,BadgeIndianRupee, CalendarCogIcon, HandshakeIcon, ScrollText, TabletSmartphone,IndianRupee,BarChart3, MessageSquareDot,MessageCircle,Mail,FileText,  UserCheck, MessageCircleQuestionMark, FileQuestionMark, Smartphone,  MessageSquareText, ThumbsUp, Clock, IdCard, ChartNetwork,Send} from "lucide-react";
import Header from '../components/Header';
import Footer from '../components/Footer';
import herologo from "../img/Supergrad-Logo.jpg";
import form from "../img/Form.png";
import Aplication from "../img/Application.png";
import Payment from "../img/Payment-Manager-icon.png";
import manegement from "../img/Query-Management-System-icon.png";
import Analyst from "../img/Reports-and-Analysis-icon.png";
import portal from "../img/Student-Admission-Portal-icon.png";
import client from "../img/Applicant-Communication.png";
import fallback from "../img/Fall-back-options.png";
import QueryManagement from "../img/Query-Management-System-icon-1.png"
import Saurabh from "../img/Sourabh-Rungta-min.png";
import Abhay from "../img/abhay-chebbi.png";
import Gulshan from "../img/Gulshan-Sehgal-IIHMR-1.jpg";
import Joseph from "../img/Joseph-Marianus-Kujur-1.png";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";






function ApplicationPlatform(){

const scrollToSection = (ref) => {
  ref.current?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};
const section1Ref = useRef(null);
const section2Ref = useRef(null);
const section3Ref = useRef(null);
const section4Ref = useRef(null);
const section5Ref = useRef(null);
const section6Ref = useRef(null);


  const [active, setactive] = useState(0);
   
    return (
        <div>
            <Header />

      {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={14} color="#111827" /> &raquo; <span className="breadcrumb-text"> Application Automation</span>
          </div>

          <h1 className="hero-heading">
           Application Automation
          </h1>

          <p className="hero-subheading">
           Create advanced, feature-rich application forms to provide your prospective students with<br></br> an interactive experience they will remember, all the while streamlining your application management experience.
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

       {/* Hero-textarea */}
      <section className="hero-textarea">
        <div className="hero-text">
          <h2 className="hero-text-heading">What is Meritto’s Application Automation Platform?</h2>
          <div class="blue-line"></div>
          <p className="hero-text-subheading">Meritto’s Application Automation helps educational organizations organize, manage and streamline applications in a unified platform. It helps you get a 360° view of your applicants and take all necessary actions. Further, you can evaluate the progress of your applications via real-time metrics and accelerate application-to-enrolment rate to optimize team productivity, deliver supreme experiences and scale quality admissions.</p>
          <p className="hero-text-subheading">From creating custom forms within minutes to streamlining departmental workflows, from managing end-to-end applicant journeys to quick processing of payments and refunds, from instantly resolving queries to track aggregated progress of applicants, the Application Automation platform empowers you and your teams to manage your applications better than before!</p>
        </div>
      </section>

      {/* feature Section */}
     <section className='feacture-section'>
      <div className='feature-content'>
        <div className='feature-content-heading'>
          <h2>What comprises the Application Automation platform?</h2>
          <div className='blue-line'></div>
        </div>
      </div>
      <div className='feature-grid'>
        <div className='feature-card' onClick={() =>{ setactive(0); scrollToSection(section1Ref);}}>
          <div className='feature-grid-icon'><img src={form} alt='form' className='feature-grid-img'/></div>
          <p>Advanced Form Builder</p>
        </div>
        <div className='feature-card' onClick={() => {setactive(1);scrollToSection(section2Ref) }}>
          <div className='feature-grid-icon'><img src={Aplication} alt='form' className='feature-grid-img'/></div>
          <p>Application Manager</p>
        </div>
        <div className='feature-card' onClick={() => {setactive(2);scrollToSection(section3Ref)}}>
          <div className='feature-grid-icon'><img src={Payment} alt='form' className='feature-grid-img'/></div>
          <p>Payment Manager</p>
        </div>
        <div className='feature-card' onClick={() => {setactive(3); scrollToSection(section4Ref)}}>
          <div className='feature-grid-icon'><img src={portal} alt='form' className='feature-grid-img'/></div>
          <p>Student Admission Portal</p>
        </div>
        <div className='feature-card' onClick={() => {setactive(4);scrollToSection(section5Ref)}}>
          <div className='feature-grid-icon'><img src={manegement} alt='form' className='feature-grid-img'/></div>
          <p>Query Management System</p>
        </div>
        <div className='feature-card' onClick={() => {setactive(5);scrollToSection(section6Ref)}}>
          <div className='feature-grid-icon'><img src={Analyst} alt='form' className='feature-grid-img'/></div>
          <p>Report and Analytics</p>
        </div>
      </div>
     </section>

     <div className='scrolled-box'>

       {/* Scrolling Grid */}
      <section ref={section1Ref} className='scrolling-grid-section'>
       <div className='scrolling-grid-section-textcontainer'>
        <h2>Provide an exceptional form-filling experience with Advanced Form Builder</h2>
        <p>Create intuitive, student-friendly application forms within minutes. Smartly capture and centralize applicant data while providing a
        one-of–a-kind form-filling experience to your prospective students.</p>
        <a href=''>Learn More &rarr;</a>
       </div>
       <div className=' scrolling-grid-section-gridcontainer'>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><Pointer  color='#4285f4' size={30}/></div>
          <p>Drag-and-Drop Form Builder</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><FileTerminalIcon color='#2ccaa2' size={30}/></div>
          <p>Scalable Custom Templates</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><FileUser  color='#e5cb3a' size={30}/></div>
          <p>Built-in Form Optimization</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><ClockArrowUp  color='#f38a21' size={30}/></div>
          <p>Real-time Auto Save</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><FolderCog  color='#e83e8c' size={30}/></div>
          <p>Document Manager </p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><HandCoins  color='#6f42c1' size={30}/></div>
          <p>Pre, Mid and Post Payment</p>
        </div>

       </div>
      </section>

       {/* Scrolling Grid 2 */}
      <section ref={section2Ref} className='scrolling-grid-section2'>
       
       <div className=' scrolling-grid-section2-gridcontainer'>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><Monitor  color='#e5cb3a' size={30}/></div>
          <p>One-View Application Manager</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><FileCheck color='#6f42c1' size={30}/></div>
          <p>Advanced Application FIlter</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><FolderUp  color='#f38a21' size={30}/></div>
          <p>Hassle-Free Data Uploads</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><TrendingUp  color='#2ccaa2' size={30}/></div>
          <p>Strategic Remarketing</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><img src={client} style={{color:"#e83e8c" , width:"40px", height:"40px"}}/></div>
          <p>Applicant Communication</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><MapPinned  color='#4285f4' size={30}/></div>
          <p>Real-time Tracker</p>
        </div>
       </div>
       <div className='scrolling-grid-section2-textcontainer'>
        <h2>Manage your applications seamlessly with Application Manager</h2>
        <p>Get a detailed view of all student applications in a one-view dashboard. Search, sort and shortlist applicants based on custom criteria, edit their details and streamline cross channel departmental workflows on a single platform to increase operational efficiency and drive conversions.</p>
        <a href=''>Lear More &rarr;</a>
       </div>
      </section>

       {/* Scrolling Grid 3 */}
       <section ref={section3Ref} className='scrolling-grid-section3'>
       <div className='scrolling-grid-section3-textcontainer'>
        <h2>Simplify application fee management with Payment Manager</h2>
        <p>Enable a smart and hassle-free way of collecting and managing application fee payments. Provide flexible fee payment options to students, and empower your finance and admission teams to manage fee collections, refunds and withdrawals seamlessly!</p>
        <a href=''>Learn More &rarr;</a>
       </div>
       <div className=' scrolling-grid-section3-gridcontainer'>
        <div className='section3-scrolling-card' >
          <div className='scrolling-icon'><BadgeIndianRupee  color='#e83e8c' size={30}/></div>
          <p>Flexible Payment Options</p>
        </div>
        <div className='section3-scrolling-card'>
          <div className='scrolling-icon'><Wallet color='#4285f4' size={30}/></div>
          <p>Multi Stage Payments</p>
        </div>
        <div className='section3-scrolling-card'>
          <div className='scrolling-icon'><CalendarCogIcon  color='#f38a21' size={30}/></div>
          <p>Automatic Split Payment</p>
        </div>
         <div className='section3-scrolling-card'>
          <div className='scrolling-icon'><HandshakeIcon  color='#6f42c1' size={30}/></div>
          <p>Dynamic Fee Collection</p>
        </div>
         <div className='section3-scrolling-card'>
          <div className='scrolling-icon'><FolderCog  color='#2ccaa2' size={30}/></div>
          <p>Discount and Vouchers </p>
        </div>
         <div className='section3-scrolling-card'>
          <div className='scrolling-icon'><ScrollText color='#e5cb3a' size={30}/></div>
          <p>One-View Purchased Summary</p>
        </div>
         <div className='section3-scrolling-card'>
          <div className='scrolling-icon'><img src={fallback} style={{color:"#4285f4" , width:"40px" , height:"40px"}}/></div>
          <p>Fallback Options</p>
        </div>
       </div>
      </section>

       {/* Scrolling Grid 4 */}
      <section ref={section4Ref} className='scrolling-grid-section4'>
       
       <div className=' scrolling-grid-section4-gridcontainer'>
        <div className='scrolling-card'>
          <div className='scrolling-icon'>
             <div style={{ position: "relative", width: "48px" , color:"#4285f4"}}><Monitor size={48} /><BarChart3 size={20} style={{ position: "absolute", top: "8px", right: "8px", color:"#4285f4"}}/></div>
          </div>
          <p>Dynamic Dashboard</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><TabletSmartphone color='#6f42c1' size={30}/></div>
          <p>My Payments</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><img src={QueryManagement} style={{width:"40px", height:"40px", color:"#e5cb3a"}}/></div>
          <p>Query Management System</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'> <div style={{ position: "relative", width: "48px", color:"#e83e8c"}}><FileText size={48} /><IndianRupee size={18}style={{position: "absolute",bottom: "4px", right: "4px", color:"#e83e8c"}} /></div>
          </div>
          <p>Post Application Payments</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><div style={{ position: "relative", width: 40, height: 40, color:"#f38a21"}}><MessageCircle size={40} />
      <Mail size={30} style={{ position: "absolute", top: "20px", left: "30px" ,color:"#f38a21"}} /></div></div>
          <p >My Communications one view lead</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><MessageSquareDot  color='#2ccaa2' size={30}/></div>
          <p>My Notifications</p>
        </div>
       </div>
       <div className='scrolling-grid-section4-textcontainer'>
        <h2>Ensure supreme applicant experiences with Student Admission Portal</h2>
        <p>Student Admission Portal by Meritto acts as a central hub for your student’s end-to-end application journey. It empowers your students with a seamless, personalized admission experience that bolsters their decision to join your institution.</p>
        <a href=''>Learn More &rarr;</a>
       </div>
      </section>

      {/* Scrolling Grid 5 */}
       <section ref={section5Ref} className='scrolling-grid-section5'>
       <div className='scrolling-grid-section5-textcontainer'>
        <h2>Manage admission queries efficiently with Query Management System</h2>
        <p>Track, manage and resolve your applicant queries instantly via multiple communication channels from anytime, anywhere and scale your admission counseling efforts in the right direction to drive seamless admissions.</p>
        <a href=''>Learn More &rarr;</a>
       </div>
       <div className=' scrolling-grid-section5-gridcontainer'>
        <div className='section5-scrolling-card' >
          <div className='scrolling-icon'><UserCheck  color='#42dcf4' size={30}/></div>
          <p>Robust Admission Support</p>
        </div>
        <div className='section5-scrolling-card'>
          <div className='scrolling-icon'>
            <div style={{ position: "relative", width: 40, height: 40, color:'#2ccaa2' }}> <MessageCircleQuestionMark size={40} />
            <Mail size={20} style={{  position: "absolute",bottom: 0,right: 0,background: "white",borderRadius: "50%", color:'#2ccaa2'}} /> </div>
          </div>
          <p>Real-time Query Allocation</p>
        </div>
        <div className='section5-scrolling-card'>
          <div className='scrolling-icon'><FileQuestionMark  color='#e83e8c' size={30}/></div>
          <p>Query Dashboard</p>
        </div>
         <div className='section5-scrolling-card'>
          <div className='scrolling-icon'>
            <div style={{ position: "relative", width: 40, height: 40, color:'#6f42c1' }}> <Smartphone size={40} />
            <MessageSquareText size={20} style={{  position: "absolute",bottom: 0,right: 0,background: "white",borderRadius: "50%", color:'#6f42c1'}} /> </div>
          </div>
          <p>QMS on Mobile</p>
        </div>
         <div className='section5-scrolling-card'>
          <div className='scrolling-icon'>
            <div style={{ position: "relative", width: 40, height: 40, color:'#f38a21' }}> <MessageSquareMore size={40} />
            <ThumbsUp size={20} style={{  position: "absolute",bottom:"30px",right: 0,background: "white",borderRadius: "50%", color:'#f38a21'}} /> </div>
          </div>
          <p>Feedback Management </p>
        </div>
         <div className='section5-scrolling-card'>
          <div className='scrolling-icon'><MessageSquareText color='#4285f4' size={30}/></div>
          <p>Push to FAQ</p>
        </div>
       </div>
      </section>

      {/* Scrolling Grid 6 */}
     <section ref={section6Ref} className='scrolling-grid-section2'>
       
       <div className=' scrolling-grid-section2-gridcontainer'>
        <div className='scrolling-card'>
          <div className='scrolling-icon'>
             <div style={{ position: "relative", width: "48px" , color:"#2ccaa2"}}><Clock size={30} /><TrendingUp size={25} style={{ position: "absolute", top: "23px", right: "20px", color:"#2ccaa2"}}/></div>
          </div>
          <p>Real-time Analytics</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'><div style={{ position: "relative", width: "48px" , color:"#f38a21"}}><Monitor size={48} /><BarChart3 size={20} style={{ position: "absolute", top: "8px", right: "8px", color:"#f38a21"}}/></div>
          </div>
          <p>Benchmarking Dashboard</p>
        </div>
        <div className='scrolling-card'>
          <div className='scrolling-icon'>
            <div style={{ position: "relative", width: "48px" , color:"#e83e8c"}}><MessageSquareText size={20} /><MessageSquareText size={20} style={{ position: "absolute", top: "8px", right: "8px", color:"#e83e8c"}}/></div>
          </div>
          <p>Student Quality Index</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><IdCard  color='#e5cb3a' size={30}/></div>
          <p>Application Dashlets</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'>
            <div style={{ position: "relative", width: 40, height: 40, color:"#4285f4"}}><ScrollText size={40} />
      <TrendingUp size={30} style={{ position: "absolute", top: "15px", left: "20px" ,color:"#4285f4"}} /></div>
          </div>
          <p>Form Wise Analytics one view lead</p>
        </div>
         <div className='scrolling-card'>
          <div className='scrolling-icon'><ChartNetwork  color='#42dcf4' size={30}/></div>
          <p>Trend Analytics</p>
        </div>
       </div>
       <div className='scrolling-grid-section2-textcontainer'>
        <h2>Make data-driven decisions with Advanced Reports and Analytics</h2>
        <p>Get a bird’s eye view of your applications, track performance of different courses and teams, customize report dashboards with your preferred dashlets, benchmark targets and analyze your applications based on your preferred metrics. Derive insights from the the data, measure team productivity and optimize admission workflows to achieve your institutional goals.</p>
        <a href=''>Learn More &rarr;</a>
       </div>
      </section>

      {/* Sales Platform Video Section */}
      <section className="crm-sales-video-section">
        <div className="crm-sales-video-container">
          <h2>Application Platform explained in minutes!</h2>
          <p>
           If you’re still unsure about how it can help you streamline your entire application process, here’s a quick video featuring one of our enrolment experts, so you could get a quick recap of our purpose-built Application Platform.
          </p>

          <div className="crm-sales-video-frame">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/_ituchY3rPY?si=xEnV_t8Aj3DXHShy" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
            </iframe>
          </div>
        </div>
      </section>

      {/* Partner Section Carousel */}

      <section className="single-carousel-section">
        <div className='single-carousel-section-heading'>
          <h2>Hear from Our Partners</h2>
        </div>
      <Carousel controls={true} indicators={true} interval={null}>

        {/* Slide 1 */}
        <Carousel.Item>
          <div className="slide-card">
            <div className='slide-card-img'>
            <img src={Saurabh} alt="Saurabh" />
            </div>
            <div className="content">
              <p>Switching from an entirely offline application process, we thought it might be daunting but we are glad that this has been a great experience with Meritto. Everything about the onboarding was quick, so it’s the solution that can immediately get you up and running in no time.Our teams are now connected more than ever, even when on the go. We never miss a pulse of what’s going on with our GD-PI processes and candidate applications. 
              Through our partnership with Meritto, we’ve been able to scale our admissions beyond what was once possible.</p>
              <a href="#">Read More</a>
              <h5>- Mr. Saurabh Rungta, Rungta Group Of Institutions</h5>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div className="slide-card">
            <div className='slide-card-img'>
            <img src={Abhay} alt="Abhay" />
            </div>
            <div className="content">
              <p>Most often than not, we tend to mix-up our process flow. NPF helped us in this as it had predefined set 
                processes that also reduced the use of additional manpower at places.</p>
              <a href="#">Read More</a>
              <h5>- Abhay Chebbi, Pro-Chancellor, Alliance University</h5>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item>
          <div className="slide-card">
            <div className='slide-card-img'>
            <img src={Gulshan} alt="Gulshan" />
            </div>
            <div className="content">
              <p>The onboarding process was quite surprising; as we expected it to take time and effort but guess what: the seamlessness is more than just a thought. It is a practice, a design embedded in the product and the transition from there on has been quite phenomenal: we were up and running in no time. Admissions are complex, and it would be, for anyone without a solution meant to solve the problems that come with it. 
                We are glad we have found our solution: Meritto. </p>
              <a href="#">Read More</a>
              <h5>- Gulshan Sehgal, Strategy, Marketing and Admissions Advisor, IIHMR University</h5>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 4 */}
        <Carousel.Item>
          <div className="slide-card">
            <div className='slide-card-img'>
            <img src={Joseph} alt="Joseph" />  
            </div>
            <div className="content">
              <p>We would like to extend our sincere gratitude and appreciation for NPF's continuous service and guidance since we associated in July 2019. Their dedicated support and hand holding during the recent Online GDPI (Virtual Post Application exercise - VPA) is a testimony of their commitment and was of substantial value to us. We take this opportunity to thank Meritto and their entire team for holding this exercise for us and training our faculty and staff to handle the system effectively. 
                We look forward to this dedicated support for our future processes too.</p>
              <a href="#">Read More</a>
              <h5>-Dr. Joseph Marianus Kujur, SJ, Director, Xavier Institute of Social Service</h5>
            </div>
          </div>
        </Carousel.Item>

      </Carousel>
    </section>
      
      {/* Feature Table Section */}
      <section className='Feature-Table-section'>
        <div className='Feature-Table_container'>
        <table className='Feature-Table'>
        <thead>
            <tr>
              <th>Features</th>
              <th>Meritto’s Application Automation Platform</th>
              <th>Other Post Application Management Systems</th>
            </tr>
          </thead>
          <tbody>
          <tr>
            <td>Advance Form Builder</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Scalable Custom Templates</td>
            <td>Yes</td>
            <td>Limited</td>
          </tr>
           <tr>
            <td>Built-in Form Optimization</td>
            <td>Yes</td> 
            <td>Manual</td>
          </tr>
           <tr>
            <td>Real-time Auto   Save</td>
            <td>Yes</td>
            <td>Manual</td>
          </tr>
           <tr>
            <td>Document Manager</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Application Manager</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Advanced Application Filters</td>
            <td>Yes</td>
            <td>Limited</td>
          </tr>
           <tr>
            <td>Real-time tracker</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Multi-stage Payments</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Automatic Split Payment</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Dynamic Fee Collection</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Student Admission Portal</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Query Management System</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Payment Manager</td>
            <td>Yes</td>
            <td>Limited</td>
          </tr>
           <tr>
            <td>Benchmarking Dashboard</td>
            <td>Yes</td>
            <td>Limited</td>
          </tr>
           <tr>
            <td>Student Quality Index</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
           <tr>
            <td>Application Dashlets</td>
            <td>Yes</td>
            <td>Limited</td>
          </tr>
           <tr>
            <td>Form-wise Analytics</td>
            <td>Yes</td>
            <td>Manual</td>
          </tr>
           <tr>
            <td>Real-time trend Analysis</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
          </tbody>
        </table>
        </div>
      </section>

       {/* FAQ Section */}
      <section className="crm-faq-section">
        <div className="crm-faq-container">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to frequently asked questions about Meritto&apos;s admission management software.</p>

          <div className="crm-faq-list">
            {[
              'What is Meritto’s AI-powered Application Automation Platform?',
              'What is the role of AI in post-application management?'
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
              Email Us &rsaquo;
            </a>
          </div>
        </div>
      </section>
      </div>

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

export default ApplicationPlatform;