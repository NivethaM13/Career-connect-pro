import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Company() {
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [description, setDescription] = useState("");

  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/company/"
      );

      setCompanies(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const addCompany = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/company/create",
        {
          company_name: companyName,
          industry,
          location,
          website,
          email,
          phone,
          company_size: companySize,
          description
        }
      );

      fetchCompanies();

      setCompanyName("");
      setIndustry("");
      setLocation("");
      setWebsite("");
      setEmail("");
      setPhone("");
      setCompanySize("");
      setDescription("");

      alert("Company Created Successfully");

    } catch (error) {
      console.log(error);
    }
  };

  const deleteCompany = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/company/${id}`
      );

      fetchCompanies();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-purple-700 via-blue-600 to-cyan-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Company Management
        </h1>

        <p className="mt-2 text-lg">
          Manage recruiter companies and profiles.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6 mb-8">

          <h2 className="text-3xl font-bold mb-6">
            Create Company
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              placeholder="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Company Size"
              value={companySize}
              onChange={(e) => setCompanySize(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <textarea
              placeholder="Company Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-3 rounded-xl"
            />

          </div>

          <button
            onClick={addCompany}
            className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl"
          >
            Create Company
          </button>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {companies.map((company) => (

            <div
              key={company.id}
              className="bg-white rounded-3xl shadow-lg p-6"
            >

              <h3 className="text-2xl font-bold">
                {company.company_name}
              </h3>

              <p>{company.industry}</p>

              <p>{company.location}</p>

              <p>{company.website}</p>

              <p>{company.email}</p>

              <p>{company.phone}</p>

              <p>{company.company_size}</p>

              <button
                onClick={() => deleteCompany(company.id)}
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

export default Company;