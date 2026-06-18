import NavigationButtons from "../components/NavigationButtons";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white p-8">
        <h1 className="text-5xl font-bold">
          Admin Dashboard
        </h1>

        <p className="mt-2">
          Platform monitoring and management.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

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

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3>Total Users</h3>
            <p className="text-4xl font-bold mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3>Total Companies</h3>
            <p className="text-4xl font-bold mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3>Total Jobs</h3>
            <p className="text-4xl font-bold mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3>Total Applications</h3>
            <p className="text-4xl font-bold mt-2">0</p>
          </div>

        </div>

        {/* Admin Actions */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Admin Controls
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <button
              onClick={() => navigate("/analytics")}
              className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-2xl font-bold"
            >
              Analytics
            </button>

            <button
              onClick={() => navigate("/jobs")}
              className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-2xl font-bold"
            >
              Manage Jobs
            </button>

            <button
          onClick={() => navigate("/audit-logs")}
         className="bg-slate-700 hover:bg-slate-800 text-white p-6 rounded-2xl font-bold"
          >
               Audit Logs
         </button>

         <button
            onClick={() => navigate("/verification")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-6 rounded-2xl font-bold"
         >
                Verification
         </button>

         <button
             onClick={() => navigate("/business-intelligence")}
             className="bg-emerald-600 hover:bg-emerald-700 text-white p-6 rounded-2xl font-bold"
         >
              Business Intelligence
         </button>

            <button
              onClick={() => navigate("/company")}
              className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-2xl font-bold"
            >
              Companies
            </button>

            <button
              onClick={() => navigate("/notifications")}
              className="bg-orange-600 hover:bg-orange-700 text-white p-6 rounded-2xl font-bold"
            >
              Notifications
            </button>

            <button
              onClick={() => navigate("/messages")}
              className="bg-pink-600 hover:bg-pink-700 text-white p-6 rounded-2xl font-bold"
            >
              Messages
            </button>

            <button
              onClick={() => navigate("/subscription-plans")}
              className="bg-cyan-600 hover:bg-cyan-700 text-white p-6 rounded-2xl font-bold"
            >
              Subscription Plans
            </button>

            <button
              onClick={() => navigate("/payments")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-6 rounded-2xl font-bold"
            >
              Payments
            </button>

            <button
              onClick={() => navigate("/application-review")}
              className="bg-red-600 hover:bg-red-700 text-white p-6 rounded-2xl font-bold"
            >
              Applications
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;