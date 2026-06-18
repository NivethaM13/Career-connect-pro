import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/application/"
      );

      setApplications(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          My Applications
        </h1>

        <p className="mt-2 text-lg">
          Track your job application status.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

          {applications.map((app) => (

            <div
              key={app.id}
              className="bg-white rounded-3xl shadow-lg p-6"
            >

              <h2 className="text-2xl font-bold">
                Application #{app.id}
              </h2>

              <p className="mt-3">
                User ID: {app.user_id}
              </p>

              <p>
                Job ID: {app.job_id}
              </p>

              <div className="mt-4">

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {app.status}
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default MyApplications;