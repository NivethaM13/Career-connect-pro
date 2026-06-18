
import {
  FaFileAlt,
  FaUserCheck,
  FaBriefcase,
  FaChartLine,
  FaFolderOpen
} from "react-icons/fa";

import { useState, useEffect } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";
import NavigationButtons from "../components/NavigationButtons";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total_jobs: 0,
    total_applications: 0,
    total_interviews: 0,
    total_notifications: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/dashboard/stats"
      );

      setStats(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          CareerConnect Pro
        </h1>

        <p className="mt-2 text-lg opacity-90">
          Welcome back! Manage your career journey.
        </p>
      </div>

      <div className="p-8">

  <div className="flex justify-between items-center">

    <NavigationButtons />

    <button
      onClick={() => {
        localStorage.removeItem("token");
        navigate("/");
      }}
      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
    >
      Logout
    </button>

  </div>



        {/* Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

          <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition">
            <FaBriefcase className="text-4xl text-blue-600 mb-4" />
            <h3 className="text-gray-500">
              Total Jobs
            </h3>
            <p className="text-3xl font-bold">
              {stats.total_jobs}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition">
            <FaUserCheck className="text-4xl text-green-600 mb-4" />
            <h3 className="text-gray-500">
              Applications
            </h3>
            <p className="text-3xl font-bold">
              {stats.total_applications}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition">
            <FaChartLine className="text-4xl text-purple-600 mb-4" />
            <h3 className="text-gray-500">
              Interviews
            </h3>
            <p className="text-3xl font-bold">
              {stats.total_interviews}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition">
            <FaFileAlt className="text-4xl text-red-600 mb-4" />
            <h3 className="text-gray-500">
              Notifications
            </h3>
            <p className="text-3xl font-bold">
              {stats.total_notifications}
            </p>
          </div>

        </div>

        {/* Modules */}
        <div className="mt-8 bg-white rounded-3xl p-8 shadow-lg">

          <h2 className="text-3xl font-bold mb-2">
            Career Management Modules
          </h2>

          <p className="text-gray-500 mb-8">
            Access all recruitment platform features from one place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <button
              onClick={() => navigate("/education")}
              className="w-full min-h-[100px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Education Management
            </button>

            <button
              onClick={() => navigate("/company")}
              className="w-full min-h-[100px] bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Company Management
            </button>

            <button
              onClick={() => navigate("/jobs")}
              className="w-full min-h-[100px] bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Job Management
            </button>

            <button
              onClick={() => navigate("/my-applications")}
              className="w-full min-h-[100px] bg-green-600 hover:bg-green-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              My Applications
            </button>

            <button
              onClick={() => navigate("/job-categories")}
              className="w-full min-h-[100px] bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Job Categories
            </button>

            <button
              onClick={() => navigate("/notifications")}
              className="w-full min-h-[100px] bg-red-600 hover:bg-red-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Notifications
            </button>

            <button
           onClick={() => navigate("/messages")}
           className="w-full min-h-[100px] bg-gradient-to-r from-cyan-600 to-blue-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
              >
                     💬 Messages Center
            </button>

            <button
              onClick={() => navigate("/application-review")}
              className="w-full min-h-[100px] bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Candidate Review
            </button>

            <button
                   onClick={() => navigate("/application-tracking")}
                className="w-full min-h-[100px] bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
                    >
                  📈 Application Tracking
             </button>

            <button
              onClick={() => navigate("/recommendations")}
              className="w-full min-h-[100px] bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Recommendations
            </button>

            <button
                onClick={() => navigate("/analytics")}
                className="w-full min-h-[100px] bg-gradient-to-r from-cyan-500 to-sky-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
                   >
                📊 Analytics & Reports
          </button>

            <button
           onClick={() => navigate("/ai-career-assistant")}
          className="w-full min-h-[100px] bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
         >
            🤖 AI Career Assistant
            </button>


         <button
                onClick={() => navigate("/subscription-plans")}
                className="w-full min-h-[100px] bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
             >
                    💳 Subscription Plans
         </button>


         <button
                onClick={() => navigate("/payments")}
                className="w-full min-h-[100px] bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
             >
                 💰 Payments & Billing
         </button>

         <button
             onClick={() => navigate("/reviews")}
             className="w-full min-h-[100px] bg-yellow-600 hover:bg-yellow-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
           >
                  Reviews & Ratings
        </button>



            <button
              onClick={() => navigate("/interviews")}
              className="w-full min-h-[100px] bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Interviews
            </button>

            <button
              onClick={() => navigate("/experience")}
              className="w-full min-h-[100px] bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Experience Management
            </button>

            <button
              onClick={() => navigate("/skills")}
              className="w-full min-h-[100px] bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Skills Management
            </button>

            <button
              className="w-full min-h-[100px] bg-sky-600 hover:bg-sky-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition"
            >
              Upload Resume
            </button>

            <button
              onClick={() => navigate("/resume-manager")}
              className="w-full min-h-[100px] bg-pink-600 hover:bg-pink-700 text-white rounded-2xl font-semibold shadow-md hover:shadow-xl transition flex items-center justify-center gap-2"
            >
              <FaFolderOpen />
              Resume Manager
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;

