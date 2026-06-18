import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Analytics() {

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
      <div className="bg-gradient-to-r from-cyan-700 via-blue-600 to-indigo-600 text-white p-8 shadow-xl">

        <h1 className="text-5xl font-bold">
          Analytics & Reports
        </h1>

        <p className="mt-2 text-lg opacity-90">
          Recruitment platform insights and statistics.
        </p>

      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        {/* Analytics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

          <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-bold text-gray-700">
              Total Jobs
            </h3>

            <p className="text-5xl font-bold text-blue-600 mt-4">
              {stats.total_jobs}
            </p>

            <p className="text-gray-500 mt-2">
              Jobs Posted
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-bold text-gray-700">
              Applications
            </h3>

            <p className="text-5xl font-bold text-green-600 mt-4">
              {stats.total_applications}
            </p>

            <p className="text-gray-500 mt-2">
              Total Applications
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-bold text-gray-700">
              Interviews
            </h3>

            <p className="text-5xl font-bold text-orange-500 mt-4">
              {stats.total_interviews}
            </p>

            <p className="text-gray-500 mt-2">
              Scheduled Interviews
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-bold text-gray-700">
              Notifications
            </h3>

            <p className="text-5xl font-bold text-purple-600 mt-4">
              {stats.total_notifications}
            </p>

            <p className="text-gray-500 mt-2">
              Total Notifications
            </p>
          </div>

        </div>

        {/* Summary */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Recruitment Summary
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between border-b pb-3">
              <span>Total Jobs Posted</span>
              <span className="font-bold">
                {stats.total_jobs}
              </span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span>Total Applications</span>
              <span className="font-bold">
                {stats.total_applications}
              </span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span>Total Interviews</span>
              <span className="font-bold">
                {stats.total_interviews}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Total Notifications</span>
              <span className="font-bold">
                {stats.total_notifications}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;