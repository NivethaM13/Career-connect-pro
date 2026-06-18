import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function ApplicationTracking() {

  const [stats, setStats] = useState({
    applied: 0,
    shortlisted: 0,
    interviews: 0,
    hired: 0,
    rejected: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/application/stats"
      );

      setStats(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Application Tracking
        </h1>

        <p className="mt-2 text-lg">
          Track your job application progress.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-6">

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">
              Applied
            </h3>

            <p className="text-4xl font-bold text-blue-600 mt-2">
              {stats.applied}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">
              Shortlisted
            </h3>

            <p className="text-4xl font-bold text-green-600 mt-2">
              {stats.shortlisted}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">
              Interviews
            </h3>

            <p className="text-4xl font-bold text-orange-500 mt-2">
              {stats.interviews}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">
              Hired
            </h3>

            <p className="text-4xl font-bold text-purple-600 mt-2">
              {stats.hired}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-gray-500">
              Rejected
            </h3>

            <p className="text-4xl font-bold text-red-600 mt-2">
              {stats.rejected}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ApplicationTracking;