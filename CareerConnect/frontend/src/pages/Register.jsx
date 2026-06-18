import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">

        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        <div className="relative mb-4">
          <FaUser className="absolute left-3 top-4 text-gray-400" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-slate-300 pl-10 p-3 rounded-xl"
          />
        </div>

        <div className="relative mb-4">
          <FaEnvelope className="absolute left-3 top-4 text-gray-400" />
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-slate-300 pl-10 p-3 rounded-xl"
          />
        </div>

        <div className="relative mb-4">
          <FaLock className="absolute left-3 top-4 text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            className="w-full border border-slate-300 pl-10 p-3 rounded-xl"
          />
        </div>

        <select className="w-full border border-slate-300 p-3 rounded-xl mb-4">
          <option>Job Seeker</option>
          <option>Recruiter</option>
        </select>

        <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-semibold">
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;