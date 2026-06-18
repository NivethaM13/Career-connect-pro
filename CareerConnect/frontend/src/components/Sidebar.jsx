import {
  FaHome,
  FaUser,
  FaFileAlt,
  FaChartBar,
  FaCog
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-72 min-h-screen bg-slate-900 text-white p-6">

      <h2 className="text-3xl font-bold mb-10">
        CareerConnect
      </h2>

      <ul className="space-y-4">

        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
          <FaHome />
          Dashboard
        </li>

        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
          <FaUser />
          Profile
        </li>

        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
          <FaFileAlt />
          Resume
        </li>

        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
          <FaChartBar />
          Analytics
        </li>

        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
          <FaCog />
          Settings
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;