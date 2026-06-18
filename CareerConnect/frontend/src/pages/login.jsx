import axios from "axios";
import {
  FaBriefcase,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      await axios.post(
        "http://127.0.0.1:8000/audit-log/create",
        {
          user_id: 1,
          action: "LOGIN",
          module_name: "Authentication",
          description: "User logged into the system"
        }
      );

      alert("Login Successful");

      const payload = JSON.parse(
        atob(response.data.access_token.split(".")[1])
      );

      alert("ROLE = " + payload.role);

      if (payload.role === "RECRUITER") {
        navigate("/hiring-dashboard");
      }
      else if (payload.role === "ADMIN") {
        navigate("/admin-dashboard");
      }
      else {
        navigate("/dashboard");
      }

    } catch (error) {

      console.log(error);

      if (error.response) {
        alert(error.response.data.detail);
      } else {
        alert("Cannot connect to backend");
      }

    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
        <div className="text-center">

          <FaBriefcase className="text-7xl mx-auto mb-6" />

          <h1 className="text-5xl font-bold mb-4">
            CareerConnect Pro
          </h1>

          <p className="text-lg">
            Find your dream job and connect with top recruiters.
          </p>

        </div>
      </div>

      <div className="flex items-center justify-center bg-slate-100">

        <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white w-full max-w-md">

          <h2 className="text-3xl font-bold text-center mb-6">
            Login
          </h2>

          <div className="relative mb-4">

            <FaEnvelope className="absolute left-3 top-4 text-gray-400" />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none pl-10 p-3 rounded-xl transition"
            />

          </div>

          <div className="relative mb-4">

            <FaLock className="absolute left-3 top-4 text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none pl-10 pr-12 p-3 rounded-xl transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-4 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>

          </div>

          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition-all duration-300 text-white py-3 rounded-xl font-semibold shadow-lg"
          >
            Login
          </button>

          <div className="flex justify-between mt-4 text-sm">

            <a
              href="#"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </a>

            <a
              href="/register"
              className="text-blue-600 hover:underline"
            >
              Register
            </a>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;