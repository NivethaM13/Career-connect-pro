import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function JobManagement() {
  const [companyId, setCompanyId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [jobType, setJobType] = useState("");
  const [experienceRequired, setExperienceRequired] = useState("");
  const [skillsRequired, setSkillsRequired] = useState("");

  const [jobs, setJobs] = useState([]);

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

  const createJob = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/job/create",
        {
          company_id: Number(companyId),
          title,
          description,
          location,
          salary,
          job_type: jobType,
          experience_required: experienceRequired,
          skills_required: skillsRequired
        }
      );

      fetchJobs();

      setCompanyId("");
      setTitle("");
      setDescription("");
      setLocation("");
      setSalary("");
      setJobType("");
      setExperienceRequired("");
      setSkillsRequired("");

      alert("Job Created Successfully");

    } catch (error) {
      console.log(error);
      alert("Failed to Create Job");
    }
  };

  const deleteJob = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/job/${id}`
      );

      fetchJobs();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Job Management
        </h1>

        <p className="mt-2 text-lg">
          Create and manage job postings.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6 mb-8">

          <h2 className="text-3xl font-bold mb-6">
            Create New Job
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              placeholder="Company ID"
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Job Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Job Type"
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Experience Required"
              value={experienceRequired}
              onChange={(e) => setExperienceRequired(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Skills Required"
              value={skillsRequired}
              onChange={(e) => setSkillsRequired(e.target.value)}
              className="border p-3 rounded-xl md:col-span-2"
            />

            <textarea
              placeholder="Job Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-3 rounded-xl md:col-span-2"
              rows="4"
            />

          </div>

          <button
            onClick={createJob}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Create Job
          </button>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {jobs.map((job) => (

            <div
              key={job.id}
              className="bg-white rounded-3xl shadow-lg p-6"
            >

              <h3 className="text-2xl font-bold">
                {job.title}
              </h3>

              <p className="mt-2">{job.location}</p>

              <p>{job.salary}</p>

              <p>{job.job_type}</p>

              <p>{job.experience_required}</p>

              <p className="mt-2 text-sm">
                {job.skills_required}
              </p>

              <div className="mt-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  {job.status}
                </span>
              </div>

              <button
                onClick={() => deleteJob(job.id)}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default JobManagement;