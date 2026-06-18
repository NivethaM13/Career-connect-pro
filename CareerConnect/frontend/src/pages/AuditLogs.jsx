import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function AuditLogs() {

  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/audit-log/"
      );

      setLogs(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-slate-800 to-slate-600 text-white p-8">
        <h1 className="text-5xl font-bold">
          Audit Logs
        </h1>

        <p className="mt-2">
          User activity and security monitoring.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Activity Logs
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full border">

              <thead>
                <tr className="bg-slate-200">
                  <th className="p-3">ID</th>
                  <th className="p-3">User ID</th>
                  <th className="p-3">Action</th>
                  <th className="p-3">Module</th>
                  <th className="p-3">Description</th>
                </tr>
              </thead>

              <tbody>

                {logs.map((log) => (

                  <tr
                    key={log.id}
                    className="border-b"
                  >
                    <td className="p-3">{log.id}</td>
                    <td className="p-3">{log.user_id}</td>
                    <td className="p-3">{log.action}</td>
                    <td className="p-3">{log.module_name}</td>
                    <td className="p-3">{log.description}</td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AuditLogs;