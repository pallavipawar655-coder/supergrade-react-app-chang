import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import MioPage from './pages/MioPage';
import MioChat from './pages/MioChat';
import Security from './pages/Security'; 
import Login from './pages/login';
import Register from './pages/register';
import DemoForm from './pages/DemoForm';
import Team from './pages/Team';
import ITTeam from './pages/ITTeams';
import FinanceTeam from './pages/Finance-Team';
import EducationTeam from './pages/Education-team';
import MarketingTeam from './pages/MarketingTeam';
import GetaCallBack from './pages/GetaCallBack';
import EduCRM from './pages/EduCRM';
import ContactUs from './ContactUs'
import UserManagement from './pages/user-management'  
import LeadManagement from './pages/LeadManagement'
import ApplicationPlatform from './pages/Application-Platform'
import Enrollymics from './pages/Enrollymics'
import CampaignManagement from './pages/Campaign-Management'
import Strategic from './pages/Strategic'
import Marketing from './MarketingAutomation'
import Coaching from './pages/Coaching'
import EdTech from './pages/EdTech' 
import AcademySection from './AcademyReactComponent';
import SupportCenter from './pages/supportcenter';
import ApplicationManager from './pages/ApplicationManager';
import OnlineDegreePage from './pages/OnlineDegree-Page';
import Querrymanagement from './pages/Querrymanagement';
import Illuminate from './pages/Illuminate';
import Preschool from './pages/Preschool-CRM';
import Admission from './pages/admission';
import Highereducation from './pages/HigherEducation';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* root renders Home */}
        <Route path='/' element={<Home />} />
        {/* optional /home path — keep pointing to Home to avoid unexpected behavior */}
        <Route path='/home' element={<Home />} />

        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/DemoForm' element={<DemoForm />} />
        <Route path='/GetaCallBack' element={<GetaCallBack />} />
        <Route path='/Team' element={<Team />} />
        <Route path='/ITTeam' element={<ITTeam />} />
        <Route path='/Finance-Team' element={<FinanceTeam />} />
        <Route path='/Education-Team' element={<EducationTeam />} />
        <Route path='/MarketingTeam' element={<MarketingTeam />} />
        <Route path='/Security' element={<Security />} />
        <Route path='/EduCRM' element={<EduCRM />} />
        <Route path='/mio' element={<MioPage />} />
        <Route path='/mio-chat' element={<MioChat />} />
        <Route path='/ContactUs' element={<ContactUs />} />
        <Route path='/user-management' element={<UserManagement />} />
        <Route path='/LeadManagement' element={<LeadManagement />} />
        <Route path='/Application-Platform' element={<ApplicationPlatform />} />
        <Route path='/Enrollymics' element={<Enrollymics />} />
        <Route path='/Campaign-Management' element={<CampaignManagement />} />  
        <Route path='/Strategic' element={<Strategic />} /> 
        <Route path='/MarketingAutomation' element={<Marketing />} /> 
        <Route path='/Coaching' element={<Coaching />} />
        <Route path='/EdTech' element={<EdTech />} /> 
        <Route path='/AcademyReactComponent' element={<AcademySection />} />
        <Route path='/supportcenter' element={<SupportCenter />} />
        <Route path='/ApplicationManager' element={<ApplicationManager />} />
        <Route path='/OnlineDegree-Page' element={<OnlineDegreePage />} />
        <Route path='/Querrymanagement' element={<Querrymanagement />} />
        <Route path='/Illuminate' element={<Illuminate/>}/>
        <Route path='/Preschool-CRM' element={<Preschool />} />
        <Route path='/admission' element={<Admission />} /> 
        <Route path='/HigherEducation' element={<Highereducation />} />
            
        {/* fallback to Home for unknown paths (prevents accidental redirects to other pages) */}
        <Route path='*' element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
