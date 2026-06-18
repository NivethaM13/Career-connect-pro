import NavigationButtons from "../components/NavigationButtons";
import { useNavigate } from "react-router-dom";

function HiringDashboard() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Hiring Dashboard
        </h1>

        <p className="mt-2 text-lg">
          Recruiter hiring analytics and candidate pipeline.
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
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-6">

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">Applications</h3>
            <p className="text-4xl font-bold mt-2">25</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">Shortlisted</h3>
            <p className="text-4xl font-bold text-green-600 mt-2">10</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">Interviews</h3>
            <p className="text-4xl font-bold text-orange-500 mt-2">5</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">Hired</h3>
            <p className="text-4xl font-bold text-blue-600 mt-2">2</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">Rejected</h3>
            <p className="text-4xl font-bold text-red-600 mt-2">8</p>
          </div>

        </div>

        {/* Recruiter Actions */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Recruiter Actions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <button
              onClick={() => navigate("/jobs")}
              className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
            >
              Manage Jobs
            </button>

            <button
              onClick={() => navigate("/application-review")}
              className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
            >
              Review Candidates
            </button>

            <button
              onClick={() => navigate("/interviews")}
              className="bg-orange-600 hover:bg-orange-700 text-white p-6 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
            >
              Schedule Interviews
            </button>

            <button
              onClick={() => navigate("/messages")}
              className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
            >
              Candidate Messages
            </button>

          </div>

        </div>

        {/* Hiring Pipeline */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Hiring Pipeline
          </h2>

          <div className="grid md:grid-cols-5 gap-4">

            <div className="bg-blue-100 p-4 rounded-xl text-center">
              <h3 className="font-bold">Applied</h3>
              <p className="text-2xl mt-2">25</p>
            </div>

            <div className="bg-green-100 p-4 rounded-xl text-center">
              <h3 className="font-bold">Shortlisted</h3>
              <p className="text-2xl mt-2">10</p>
            </div>

            <div className="bg-yellow-100 p-4 rounded-xl text-center">
              <h3 className="font-bold">Interview</h3>
              <p className="text-2xl mt-2">5</p>
            </div>

            <div className="bg-purple-100 p-4 rounded-xl text-center">
              <h3 className="font-bold">Hired</h3>
              <p className="text-2xl mt-2">2</p>
            </div>

            <div className="bg-red-100 p-4 rounded-xl text-center">
              <h3 className="font-bold">Rejected</h3>
              <p className="text-2xl mt-2">8</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default HiringDashboard;