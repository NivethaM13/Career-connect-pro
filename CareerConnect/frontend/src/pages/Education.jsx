import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Education() {
  const [institution, setInstitution] = useState("");
  const [degree, setDegree] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [grade, setGrade] = useState("");
  const [certification, setCertification] = useState("");

  const [educationList, setEducationList] = useState([]);

  useEffect(() => {
    fetchEducation();
  }, []);

  const fetchEducation = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/education/"
      );

      setEducationList(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const addEducation = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/education/create",
        {
          institution,
          degree,
          field_of_study: fieldOfStudy,
          start_year: startYear,
          end_year: endYear,
          grade,
          certification
        }
      );

      fetchEducation();

      setInstitution("");
      setDegree("");
      setFieldOfStudy("");
      setStartYear("");
      setEndYear("");
      setGrade("");
      setCertification("");

      alert("Education Added Successfully");

    } catch (error) {
      console.log(error);
    }
  };

  const deleteEducation = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/education/${id}`
      );

      fetchEducation();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Education Management
        </h1>

        <p className="mt-2 text-lg">
          Manage academic history and certifications.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6 mb-8">

          <h2 className="text-3xl font-bold mb-6">
            Add Education
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Institution"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Degree"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Field of Study"
              value={fieldOfStudy}
              onChange={(e) => setFieldOfStudy(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Grade / CGPA"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Start Year"
              value={startYear}
              onChange={(e) => setStartYear(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="End Year"
              value={endYear}
              onChange={(e) => setEndYear(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Certification"
              value={certification}
              onChange={(e) => setCertification(e.target.value)}
              className="border p-3 rounded-xl md:col-span-2"
            />

          </div>

          <button
            onClick={addEducation}
            className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl"
          >
            Add Education
          </button>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {educationList.map((edu) => (

            <div
              key={edu.id}
              className="bg-white rounded-3xl shadow-lg p-6"
            >

              <h3 className="text-2xl font-bold">
                {edu.degree}
              </h3>

              <p className="text-gray-600">
                {edu.institution}
              </p>

              <p className="mt-2">
                {edu.field_of_study}
              </p>

              <p>
                {edu.start_year} - {edu.end_year}
              </p>

              <p>
                Grade: {edu.grade}
              </p>

              <p>
                Certificate: {edu.certification}
              </p>

              <button
                onClick={() => deleteEducation(edu.id)}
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

export default Education;