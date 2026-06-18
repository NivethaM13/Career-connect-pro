import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Skills() {
  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");

  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/skills/"
      );

      setSkills(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const addSkill = async () => {
    try {

      if (!skillName || !category || !level) {
        alert("Please fill all fields");
        return;
      }

      await axios.post(
        "http://127.0.0.1:8000/skills/create",
        {
          skill_name: skillName,
          category: category,
          level: level
        }
      );

      setSkillName("");
      setCategory("");
      setLevel("");

      fetchSkills();

      alert("Skill Added Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Add Skill");

    }
  };

  const deleteSkill = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/skills/${id}`
      );

      fetchSkills();

      alert("Skill Deleted Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Delete Skill");

    }

  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Skills Management
        </h1>

        <p className="mt-2 text-lg opacity-90">
          Showcase your professional skills and expertise.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        {/* Add Skill Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Add New Skill
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Skill Name"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              className="border p-4 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border p-4 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
            />

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="border p-4 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
            >
              <option value="">Select Level</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

          </div>

          <button
            onClick={addSkill}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition"
          >
            Add Skill
          </button>

        </div>

        {/* Skills Section */}
        <div>

          <h2 className="text-3xl font-bold mb-6">
            My Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {skills.map((skill) => (

              <div
                key={skill.id}
                className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >

                <h3 className="text-2xl font-bold mb-4">
                  {skill.skill_name}
                </h3>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {skill.category}
                </span>

                <div className="mt-4 flex justify-between items-center">

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      skill.level === "Advanced"
                        ? "bg-green-100 text-green-700"
                        : skill.level === "Intermediate"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {skill.level}
                  </span>

                  <button
                    onClick={() => deleteSkill(skill.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Skills;