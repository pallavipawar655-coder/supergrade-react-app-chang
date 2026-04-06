import React,{useState} from "react";
import { Link } from "react-router-dom";
import './Finance-Team.css'
import Header from '../components/Header'
import hero from '../img/hero.png';
import { Home, Lock, MessageCircle,X,Send } from "lucide-react";
import workflowImg from "../img/f-workflow.png";
import Paymentimg from "../img/f-Accept-Payments.png";
import Financedashboar from "../img/f-dashboard.png";
import GST from "../img/f-GST.png";
import Forcasting from "../img/f-observe.png";
import Coin from "../img/f-Recurring.png";
import SS from "../img/centerimg.png";
import teammoney from "../img/Finance-Team_0045_pay-4.png";
import exchagemoney from "../img/Finance-Team_0047_money-exchange.png";
import flexpayment from "../img/Finance-Team_flexible_payment.png";
import powerpayment from "../img/Finance-Team_power_workflow-4.png";
import Payment from "../img/Start-accepting-payments.png";
import browser from "../img/Marketing-Team-Assests_0020_browser.png";
import Http from "../img/Finance-Team_0028_http-1.png";
import QR from "../img/Finance-Team_0029_qr-code.png";
import EMI from "../img/Finance-Team_0030_tax-free.png";
import Cheque from "../img/Finance-Team_0032_cheque-3.png";
import Integretion from "../img/Finance-Team_0031_continuous.png";
import conditinalpay from "../img/Effortlessly-manage-advanced.png";
import Leetfee from "../img/Finance-Team_0024_late.png";
import getway from "../img/Finance-Team_0025_payment-gateway-1.png";
import network from "../img/Finance-Team_0022_network-2.png";
import getway2 from "../img/Finance-Team_0023_payment-gateway-2.png"
import Api from "../img/Finance-Team_0021_api.png";
import discount from "../img/discount-vouchers-and-coupons.png";
import vovchers from "../img/Finance-Team_0043_coupon.png";
import Analyzer from "../img/Finance-Team_0040_analyzer-1.png";
import Financediscount from "../img/Finance-Team_0041_discount-2.png";
import peoples from "../img/Finance-Team_0042_people.png";
import Bank from "../img/multiple-bank-accounts.png";
import bankbild from "../img/Finance-Team_0038_bank-3.png";
import dashboard from "../img/Finance-Team_0037_dashboard-3.png";
import bankusers from "../img/Finance-Team_0036_user-7.png";
import creditcard from "../img/Finance-Team_0035_credit-card-12.png";
import banner from "../img/collexo-central-banner.png";
import monitor from "../img/monitor-1.png";
import dashboard2 from "../img/f-i-dashboard.png";
import logo from "../img/f-login.png";
import viewdashboard from "../img/Finance-Team_0020_dashboard-3-copy.png";
import centralizeboard from "../img/Finance-Team_0045_pay-4.png";
import transaction from "../img/f-transaction.png";
import settlement from "../img/simplify-reconciliation-and-settlements.png";
import  setting2  from "../img/Finance-Team_0034_settings-2.png";
import iconmonitor from "../img/icon-monitor.png";
import settingdashbord from "../img/f-i-dashboard.png";
import mappin from "../img/Finance-Team_0033_destination.png";
import automate from "../img/automate-GST-_-Surcharge.png";
import tax from "../img/tax.png";
import taxes from "../img/taxes.png";
import peopletax from "../img/personal.png";
import Gstdashboard from "../img/f-i-dashboard.png";
import review1 from "../img/review1.png";
import review2 from "../img/review2.png";
import review3 from "../img/review3.png";
import review4 from "../img/review4.png";
import meritto from "../img/meritto.png";
import collexo from "../img/collexo-logo.png";
import uniapply from "../img/uniapply-black.png";
import googleplay from "../img/google-play-1.png";
import ios from "../img/ios.png";
import twitter from "../img/Twitter-Log-Black.png";
import supergrad from "../img/Supergrad-Logo.jpg";
import facebook from "../img/facebook.png";
import linkedin from "../img/linkedin.png";
import insta from "../img/insta.jfif";
import youtube from "../img/youtube.png";
import nopaperforms from "../img/NoPaperForms-Logo.png";
import herologo from "../img/Supergrad-Logo.jpg";
import { ArrowIcon } from "../components/Icons";

function FinanceTeam() {

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);
  return (
    <div>
      <Header />

      {/* Main Hero Section */}
      <main className="crm-hero-section">
        <div className="crm-hero-content">
          <div className="breadcrumbs">
            <Home size={15} color="#0c111c" /> &raquo; <span className="breadcrumb-text">Education Payment Platform For Finance Teams</span>
          </div>

          <h1 className="hero-heading">
            A unified payment platform for finance teams in educational organizations
          </h1>

          <p className="hero-subheading">
            Get 360° control and transform the way <br />you collect, manage, and track all your fee payments.
          </p>

          <button className="hero-btn">Schedule a Demo &gt;</button>
        </div>

        <div className="crm-hero-img-container">
          <div className="hero-img-section">
            <img src={hero} className="hero-img" />
          </div>
          {/* Side badge aligned to right of the screen */}
          <div className="side-badge">Get a Callback</div>
        </div>
      </main>

      {/* Hero-textarea */}
      <section className="hero-textarea">
        <div className="hero-text">
          <p className="hero-text-heading">Purpose-built for Finance teams to seamlessly manage enrollment fees</p>
          <p className="hero-text-subheading">Make fee collection easier, faster, and more secure with one-click payment automation, fee forecasting, finance dashboards, run-time settlement reports and more, that Collexo, a purpose-built unified payment platform by Meritto offers in one single platform.</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="crm-features-section">
        <div className="crm-features-header">
          <h2>It’s everything your finance teams need to do more</h2>
          <p>With our comprehensive suite of powerful yet easy-to-use features, your teams could stay on top of all their tasks in one place, saving time and reducing errors.</p>
        </div>

        <div className="crm-features-grid">
          <div className="feature-card">
            <div className="feature-icon"><img src={workflowImg} alt="workflowImg" className="feature-iconimg" /></div>
            <h3>Extensive Fee Workflows</h3>
            <p>Seamlessly collect one-time or recurring fee <br></br>payments through your preferred payment<br /> channels.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><img src={Paymentimg} alt="Paymentimg" className="feature-iconimg" /></div>
            <h3>Payment Settlement in Multiple Accounts</h3>
            <p>Equip teams with a conditional logic builder to settle fee payments in the right bank account.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><img src={Coin} alt="Coin" className="feature-iconimg" /></div>
            <h3>Reconciliation & Settlement Reports</h3>
            <p> Map transactions in real-time and get detailed settlement reports for hassle-free reconciliation.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><img src={GST} alt="GST" className="feature-iconimg" /></div>
            <h3>Automate GST & Surcharge Handling</h3>
            <p>Split taxes into SGST, CGST, and IGST in no time and automatically configure surcharge and convenience fees.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><img src={Forcasting} alt="Forcasting" className="feature-iconimg" /></div>
            <h3>Fee Forecasting</h3>
            <p>Predict your overall revenue generation with complete visibility of end-to-end financial activities.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><img src={Financedashboar} alt="Financedashboar" className="feature-iconimg" /></div>
            <h3>360° Finance Tracking</h3>
            <p>Get core insights and analytics at your fingertips to stay on top of your enrollments and their fee payments</p>
          </div>
        </div>
        <div className="feature-card-link-div">
          <a href="" className="feature-card-link">Know More &rarr;</a>
        </div>
      </section>

      {/* Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Collect any type of fee in seconds</h2>
          <p>Whether it is admission, tuition, examination, transportation, certification, crash course, course material or hostel fee, equip your finance<br /> teams to seamlessly collect it through all student touchpoints and channels.</p>
          <a href="" className="crm-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="crm-dashboard-imgsection">
          <img src={SS} alt="" className="crm-dashboard-img" />
        </div>
      </section>

      {/* Solutions Grid Section */}
      <section className="crm-solutions-section">
        <div className="crm-solutions-grid">
          <div className="solution-card">
            <div className="solution-icon-wrap"><img src={teammoney} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="solution-text">
              <span className="text-dark">Collect Instant One Time Fee</span>
            </div>
          </div>

          <div className="solution-card">
            <div className="solution-icon-wrap"><img src={exchagemoney} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="solution-text">
              <span className="text-blue">Set up Recurring Payments</span>
            </div>
          </div>

          <div className="solution-card">
            <div className="solution-icon-wrap"><img src={flexpayment} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="solution-text">
              <span className="text-blue">Flexible Partial Payment Collection</span>

            </div>
          </div>

          <div className="solution-card">
            <div className="solution-icon-wrap"><img src={powerpayment} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="solution-text">
              <span className="text-dark">Powerful Conditional Workflow Builder</span>
            </div>
          </div>
        </div>
      </section>

      {/* accepting payments Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Start accepting payments, anytime and anywhere</h2>
          <p>Offer a frictionless checkout to students as they quickly pay via payment mode of their choice: Credit/Debit Card, UPI, Wallets, and <br/>Netbanking. Enable your teams with the flexibility to accept payments through ERP, personalized payment links, enrollment cloud, and your<br/> own website.</p>
          <a href="" className="accepting-payments-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="crm-dashboard-imgsection">
          <img src={Payment} alt="" className="accepting-payments-dashboard-img" />
        </div>
      </section>

      {/* accepting payments Grid Section */}
      <section className="crm-accepting-section">
        <div className="crm-accepting-grid">
          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={browser} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">All Payment Modes at one place</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={Http} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-blue">Instant No Code Payment Links</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={QR} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-blue">Create Payment QR Codes</span>

            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={EMI} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">No Cost and Interest based EMIs</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={Cheque} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Accept Cheque/DD Payments</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={Integretion} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">No Integration Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* conditional payments Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Build complex Conditional Payment Workflows in minutes!</h2>
          <p>Automate your fee collection process by creating conditional payment workflows and collect any type of fee within seconds. Configure discounts, create simplified payment plans, and launch new programs/offerings in just a few clicks.</p>
          <a href="" className="accepting-payments-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="crm-dashboard-imgsection">
          <img src={conditinalpay} alt="" className="conditional-payments-dashboard-img" />
        </div>
      </section>

      {/* conditional payments Grid Section */}
      <section className="crm-accepting-section">
        <div className="crm-accepting-grid">
          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={powerpayment} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Conditional Workflow Builder</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={Leetfee} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-blue">Late Fee Configuration</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={getway} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-blue">Trigger Based Payment Collection</span>

            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={network} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Configurable Workflows for each program/fee</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={getway2} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Student Specific Fee Collection</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={Api} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Powerful APIs to fetch variables</span>
            </div>
          </div>
        </div>
      </section>

      {/*  vouchers and coupons Dashboard Mockup Section */}
      <section className="vouchers-coupons-dashboard-section">
        <div className="vouchers-coupons-dashboard-header">
          <h2>Offer personalized discount vouchers and coupons</h2>
          <p>Whether you’re looking to run a promotional campaign or offer student-specific discounts, Collexo by Meritto allows you to create and share payment links instantly</p>
          <a href="" className="vouchers-coupons-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="vouchers-coupons-dashboard-imgsection">
          <img src={discount} alt="" className="vouchers-coupons-dashboard-img" />
        </div>
      </section>

      {/*  vouchers and coupons Grid Section */}
      <section className="vouchers-coupons-section">
        <div className="vouchers-coupons-grid">
          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={vovchers} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">Collect Instant One Time Fee</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={Analyzer} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Set up Recurring Payments</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={Financediscount} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Flexible Partial Payment Collection</span>

            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={peoples} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">Powerful Conditional Workflow Builder</span>
            </div>
          </div>
        </div>
      </section>

       {/*  Route Payment Dashboard Mockup Section */}
      <section className="vouchers-coupons-dashboard-section">
        <div className="vouchers-coupons-dashboard-header">
          <h2>Route payments directly into multiple bank accounts</h2>
          <p>Route fee payments to different bank accounts automatically with our powerful Logic Builder and cut down on manual dependencies of teams. Keep a track of all payments from a single dashboard with real-time settlement reports.</p>
          <a href="" className="vouchers-coupons-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="vouchers-coupons-dashboard-imgsection">
          <img src={Bank} alt="" className="vouchers-coupons-dashboard-img" />
        </div>
      </section>

      {/*  Route Payment Grid Section */}
      <section className="vouchers-coupons-section">
        <div className="vouchers-coupons-grid">
          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={bankbild} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">Logic based Payment Routing</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={creditcard} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Hassle Free Settlements</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={bankusers} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Configure Multiple Accounts</span>

            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={dashboard} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">One View Reconciliation Dashboard</span>
            </div>
          </div>
        </div>
      </section>

      {/* finances Dashboard Mockup Section */}
      <section className="crm-dashboard-section">
        <div className="crm-dashboard-header">
          <h2>Get complete visibility of your finances, in real time</h2>
          <p>Keep track of all your fee payments and collections with real time transaction reports. Automatically map all incoming fee payments to directly eliminating suspense entries.</p>
          <a href="" className="accepting-payments-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="crm-dashboard-imgsection">
          <img src={banner} alt="" className="accepting-payments-dashboard-img" />
        </div>
      </section>

      {/* finances Grid Section */}
      <section className="crm-accepting-section">
        <div className="crm-accepting-grid">
          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={monitor} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Real Time Payment Dashboard</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={logo} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-blue">No more Suspense Entries</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={dashboard2} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-blue">Instant Settlement Reports</span>

            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={transaction} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Detailed Transaction History</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={viewdashboard} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">One View Reconciliation Dashboard</span>
            </div>
          </div>

          <div className="accepting-card">
            <div className="accepting-icon-wrap"><img src={centralizeboard} alt="img" className="solution-icon-wrap-img" /></div>
            <div className="accepting-text">
              <span className="accepting-text-dark">Centralize and Track Offline Payments</span>
            </div>
          </div>
        </div>
      </section>

       {/*  matter of minutes Dashboard Mockup Section */}
      <section className="vouchers-coupons-dashboard-section">
        <div className="vouchers-coupons-dashboard-header">
          <h2>Make reconciliation a matter of minutes</h2>
          <p>Simplify and accelerate how you reconcile and recognize transactions. Get complete visibility of settlements against each student and transactions with intuitive reports.</p>
          <a href="" className="vouchers-coupons-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="matter-minutes-dashboard-imgsection">
          <img src={settlement} alt="" className="matter-minutes-dashboard-img" />
        </div>
      </section>

      {/* matter of minutes Grid Section */}
      <section className="vouchers-coupons-section">
        <div className="vouchers-coupons-grid">
          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={setting2} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">No more manual processes</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={mappin} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Map transactions to each student</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={iconmonitor} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Consolidated Reports</span>

            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={settingdashbord} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">One View Settlement Report</span>
            </div>
          </div>
        </div>
      </section>

      {/* Automate GST Dashboard Mockup Section */}
      <section className="vouchers-coupons-dashboard-section">
        <div className="vouchers-coupons-dashboard-header">
          <h2>Automate GST & Surcharge handling</h2>
          <p>We’ve built GST Calculators for you so that you don’t have to automatically split taxes into SGST, IGST, CGST based on your and student’s location. Configure surcharge, convenience fee as desired with a complete breakup of tax calculations and watch it unfold on the checkout page instantly.</p>
          <a href="" className="vouchers-coupons-dashboard-link">Know More &rarr;</a>
        </div>
        <div className="vouchers-coupons-dashboard-imgsection">
          <img src={automate} alt="" className="vouchers-coupons-dashboard-img" />
        </div>
      </section>

      {/*  Automate GST Grid Section */}
      <section className="vouchers-coupons-section">
        <div className="vouchers-coupons-grid">
          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={tax} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">Generate Tax Invoices</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={taxes} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Hassle-Free GST Compliances</span>
            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={peopletax} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-blue">Item Wise Tax Handling</span>

            </div>
          </div>

          <div className="vouchers-coupons-card">
            <div className="vouchers-coupons-icon-wrap"><img src={Gstdashboard} alt="img" className="vouchers-coupons-icon-wrap-img" /></div>
            <div className="vouchers-coupons-text">
              <span className="text-dark">Real-Time Reports and Analytics</span>
            </div>
          </div>
        </div>
      </section>


         {/* Sales Platform Video Section */}
      <section className="crm-sales-video-section">
        <div className="crm-sales-video-container">
          <h2>An Education Payment Cloud explained in minutes!</h2>
          <p>
           If you’re still unsure about how Collexo can transform the way you collect, track and manage your fee payments, check out this quick video featuring one of our experts for a recap of its powerful features.
          </p>

          <div className="crm-sales-video-frame">
            <iframe
              src="https://www.youtube.com/embed/DCvZgNMfeEM?si=Ro7ndwjeZpWBAjZW" 
              title="YouTube video player"  
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerpolicy="strict-origin-when-cross-origin" 
              allowfullscreen>
              </iframe>"
          </div>
          <div>
          </div>
        </div>
      </section>

       {/* More Teams Section */}
      <section className="crm-more-teams-section">
        <div className="crm-more-teams-container">
          <h2>There’s more for all your teams</h2>
          <p>Know more about our solutions that empower your teams to do more of everything that’s important</p>

          <div className="crm-more-teams-grid">
            {[
              {
                label: 'Admission',
                bgClass: 'team-card-admission',
                avatar:
                 "https://www.meritto.com/wp-content/uploads/2021/04/admission-min.webp"
              },
              {
                label: 'Sales',
                bgClass: 'team-card-Sales',
                avatar:
                  "https://www.meritto.com/wp-content/uploads/2021/04/counseling-min.webp"
              },
              {
                label: 'Marketing',
                bgClass: 'team-card-Marketing',
                avatar:
                 "https://www.meritto.com/wp-content/uploads/2021/04/marketing-min.webp"
              },
              {
                label: 'IT',
                bgClass: 'team-card-It',
                avatar:
                  "https://www.meritto.com/wp-content/uploads/2021/04/it-min.webp"
              },
              {
                label: 'Management',
                bgClass: 'team-card-Management',
                avatar:
                  "https://www.meritto.com/wp-content/uploads/2021/04/management-min.webp"
              }
            ].map((team) => (
              <div className="crm-team-solution-card" key={team.label}>
                <div className={`crm-team-avatar-box ${team.bgClass}`}>
                  <img src={team.avatar} alt={team.label} loading="lazy" />
                </div>
                <span>{team.label}</span>
              </div>
            ))}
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
              { name: 'G2', rating: '5/5', alt: 'G2 dummy logo', stars: 5, image: review1},
              { name: 'Capterra', rating: '4.5/5', alt: 'Capterra dummy logo', stars: 4.5, image: review2 },
              { name: 'Software Advice', rating: '4.5/5', alt: 'Software Advice dummy logo', stars: 4.5, image: review3 },
              { name: 'GetApp', rating: '4.5/5', alt: 'GetApp dummy logo', stars: 4.5, image: review4 }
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
              'What is Collexo?',
              'How is Collexo helpful for Finance teams?',
              "How does Collexo use Al to enhance financial visibility for education finance teams?",
              "How does Collexo automate reconciliation and settlement using Al?",
              "What is the difference between Collexo and Payment Gateway",
              "Does your finance team need to subscribe to a Payment Gateway if they get Collexo?",
              "Can your finance teams route payments to multiple accounts on Collexo?"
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

export default FinanceTeam;