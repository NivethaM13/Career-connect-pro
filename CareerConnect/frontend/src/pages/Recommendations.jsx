
import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Recommendations() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/recommendation/"
      );

      setJobs(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white p-8">
        <h1 className="text-5xl font-bold">
          Job Recommendations
        </h1>

        <p className="mt-2 text-lg">
          Personalized jobs based on candidate skills.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <h2 className="text-3xl font-bold mt-8 mb-6">
          Recommended Jobs
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  

  {jobs.length === 0 ? (

  <div className="col-span-3 bg-white p-8 rounded-3xl shadow-lg text-center">
    <h3 className="text-2xl font-bold">
      No Recommendations Found
    </h3>

    <p className="text-gray-500 mt-2">
      Add more skills to receive personalized job recommendations.
    </p>
  </div>

) : (

  jobs.map((job) => (

            <div
              key={job.id}
              className="bg-white p-6 rounded-3xl shadow-lg"
            >

              <h3 className="text-2xl font-bold">
                {job.title}
              </h3>

              <p className="mt-3">
                {job.description}
              </p>

              <p className="mt-3">
                <strong>Location:</strong>
                {" "}
                {job.location}
              </p>

              <p>
                <strong>Salary:</strong>
                {" "}
                {job.salary}
              </p>

              <p>
                <strong>Skills:</strong>
                {" "}
                {job.skills_required}
              </p>

              <div className="mt-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Recommended
                </span>
              </div>

            </div>

                ))

)}

        </div>

      </div>

    </div>
  );
}

export default Recommendations;

