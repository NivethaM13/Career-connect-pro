import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Experience() {
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentJob, setCurrentJob] = useState("No");
  const [description, setDescription] = useState("");

  const [experienceList, setExperienceList] = useState([]);

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/experience/"
      );

      setExperienceList(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const addExperience = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/experience/create",
        {
          company_name: companyName,
          job_title: jobTitle,
          employment_type: employmentType,
          start_date: startDate,
          end_date: endDate,
          current_job: currentJob,
          description: description
        }
      );

      fetchExperience();

      setCompanyName("");
      setJobTitle("");
      setEmploymentType("");
      setStartDate("");
      setEndDate("");
      setCurrentJob("No");
      setDescription("");

      alert("Experience Added Successfully");

    } catch (error) {
      console.log(error);
    }
  };

  const deleteExperience = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/experience/${id}`
      );

      fetchExperience();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-yellow-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Experience Management
        </h1>

        <p className="mt-2 text-lg">
          Manage your professional work history.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6 mb-8">

          <h2 className="text-3xl font-bold mb-6">
            Add Experience
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Job Title"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Employment Type"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Start Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <select
              value={currentJob}
              onChange={(e) => setCurrentJob(e.target.value)}
              className="border p-3 rounded-xl"
            >
              <option>No</option>
              <option>Yes</option>
            </select>

            <textarea
              placeholder="Job Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-3 rounded-xl md:col-span-2"
              rows="4"
            />

          </div>

          <button
            onClick={addExperience}
            className="mt-6 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl"
          >
            Add Experience
          </button>

        </div>

        <div className="space-y-6">

          {experienceList.map((exp) => (

            <div
              key={exp.id}
              className="bg-white rounded-3xl shadow-lg p-6"
            >

              <h3 className="text-2xl font-bold">
                {exp.job_title}
              </h3>

              <p className="text-gray-600">
                {exp.company_name}
              </p>

              <p>
                {exp.employment_type}
              </p>

              <p>
                {exp.start_date} - {exp.end_date}
              </p>

              <p>
                Current Job: {exp.current_job}
              </p>

              <p className="mt-2">
                {exp.description}
              </p>

              <button
                onClick={() => deleteExperience(exp.id)}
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

export default Experience;