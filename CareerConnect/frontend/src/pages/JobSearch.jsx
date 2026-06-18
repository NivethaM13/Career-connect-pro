import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function JobSearch() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/job/"
      );

      setJobs(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const applyJob = async (jobId) => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/application/apply",
        {
          user_id: 1,
          job_id: jobId
        }
      );

      alert("Applied Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Apply");

    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Job Search
        </h1>

        <p className="mt-2 text-lg">
          Discover and apply for your dream job.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white p-6 rounded-3xl shadow-xl mb-8 mt-6">

          <input
            type="text"
            placeholder="Search by Job Title or Location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-4 rounded-xl"
          />

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredJobs.map((job) => (

            <div
              key={job.id}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
            >

              <h2 className="text-2xl font-bold">
                {job.title}
              </h2>

              <p className="text-gray-500 mt-2">
                📍 {job.location}
              </p>

              <p className="mt-2">
                💰 {job.salary}
              </p>

              <p>
                🕒 {job.job_type}
              </p>

              <p>
                👨‍💻 {job.experience_required}
              </p>

              <div className="mt-4">

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {job.skills_required}
                </span>

              </div>

              <p className="mt-4 text-gray-600">
                {job.description}
              </p>

              <button
                onClick={() => applyJob(job.id)}
                className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
              >
                Apply Now
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default JobSearch;