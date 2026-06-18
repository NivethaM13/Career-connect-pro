import { BrowserRouter, Routes, Route } from "react-router-dom";
import Skills from "./pages/Skills";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResumeManager from "./pages/ResumeManager";
import Dashboard from "./pages/Dashboard";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Company from "./pages/Company";
import JobManagement from "./pages/JobManagement";
import JobSearch from "./pages/JobSearch";
import MyApplications from "./pages/MyApplications";
import JobCategories from "./pages/JobCategories";
import ApplicationReview from "./pages/ApplicationReview";
import InterviewManagement from "./pages/InterviewManagement";
import Recommendations from "./pages/Recommendations";
import Notifications from "./pages/Notifications";
import HiringDashboard from "./pages/HiringDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Analytics from "./pages/Analytics";
import ApplicationTracking from "./pages/ApplicationTracking";
import Messages from "./pages/Messages";
import AICareerAssistant from "./pages/AICareerAssistant";
import SubscriptionPlans from "./pages/SubscriptionPlans";
import Payments from "./pages/Payments";
import Reviews from "./pages/Reviews";
import AuditLogs from "./pages/AuditLogs";
import Verification from "./pages/Verification";
import BusinessIntelligence from "./pages/BusinessIntelligence";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume-manager" element={<ResumeManager />} />
        <Route path="/education" element={<Education />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/company" element={<Company />} />
        <Route path="/jobs" element={<JobManagement />} />
        <Route path="/job-search" element={<JobSearch />} />

        <Route
            path="/ai-career-assistant"
           element={<AICareerAssistant />}
         />

         <Route
             path="/business-intelligence"
             element={<BusinessIntelligence />}
         />


         <Route
             path="/reviews"
             element={<Reviews />}
          />


         <Route
             path="/payments"
             element={<Payments />}
         />

        <Route
          path="/recommendations"
          element={<Recommendations />}
        />


        <Route
          path="/audit-logs"
          element={<AuditLogs />}
         />

         <Route
            path="/verification"
            element={<Verification />}
          />
        
        <Route
          path="/messages"
          element={<Messages />}
         />

        <Route
            path="/subscription-plans"
            element={<SubscriptionPlans />}
           />

        <Route
          path="/notifications"
          element={<Notifications />}
         />

         <Route
            path="/subscription-plans"
            element={<SubscriptionPlans />}
          />

        <Route
          path="/interviews"
          element={<InterviewManagement />}
          />

          <Route
            path="/application-tracking"
            element={<ApplicationTracking />}
            />

          <Route
             path="/hiring-dashboard"
             element={<HiringDashboard />}
           />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
              path="/admin-dashboard"
              element={<AdminDashboard />}
          />
            
            <Route
             path="/analytics"
              element={<Analytics />}
           />
          
        <Route
          path="/my-applications"
          element={<MyApplications />}
         />

         <Route
          path="/application-review"
          element={<ApplicationReview />}
         />

         <Route path="/job-categories" element={<JobCategories />} />

         
      </Routes>
    </BrowserRouter>
  );
}

export default App;