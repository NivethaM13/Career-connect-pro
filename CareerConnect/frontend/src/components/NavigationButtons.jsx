import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaHome } from "react-icons/fa";

function NavigationButtons() {

  const navigate = useNavigate();

  return (
    <div className="flex gap-3 mb-6">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl hover:bg-slate-900"
      >
        <FaArrowLeft />
        Back
      </button>

      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
      >
        <FaHome />
        Home
      </button>

    </div>
  );
}

export default NavigationButtons;