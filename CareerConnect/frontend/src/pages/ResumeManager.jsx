import {
  FaFilePdf,
  FaDownload,
  FaEye,
  FaCloudUploadAlt
} from "react-icons/fa";

import { useEffect, useState } from "react";
import axios from "axios";

import NavigationButtons from "../components/NavigationButtons";

function ResumeManager() {

  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/profile/resume-versions"
      );

      setResumes(response.data.resumes);

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-purple-700 via-blue-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Resume Management
        </h1>

        <p className="mt-2 text-lg opacity-90">
          Manage multiple resume versions professionally.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-2xl font-bold">
                Upload New Resume
              </h2>

              <p className="text-gray-500 mt-2">
                Keep multiple resume versions for different jobs.
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2">
              <FaCloudUploadAlt />
              Upload Resume
            </button>

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            My Resume Versions
          </h2>

          <div className="space-y-5">

            {resumes.map((resume, index) => (

              <div
                key={index}
                className="border rounded-2xl p-5 flex justify-between items-center hover:shadow-lg transition"
              >

                <div className="flex items-center gap-4">

                  <FaFilePdf className="text-red-500 text-4xl" />

                  <div>

                    <h3 className="font-bold text-lg">
                      {resume}
                    </h3>

                    {index === 0 && (
                      <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        Latest Version
                      </span>
                    )}

                  </div>

                </div>

                <div className="flex gap-3">

                  <a
                    href={`http://127.0.0.1:8000/profile/preview-resume/${resume}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
                  >
                    <FaEye />
                    Preview
                  </a>

                  <a
                    href={`http://127.0.0.1:8000/profile/download-resume/${resume}`}
                    className="bg-green-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
                  >
                    <FaDownload />
                    Download
                  </a>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ResumeManager;