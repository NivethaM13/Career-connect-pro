import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Verification() {

  const [verifications, setVerifications] = useState([]);

  useEffect(() => {
    fetchVerifications();
  }, []);

  const fetchVerifications = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/verification/"
      );

      setVerifications(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const approveVerification = async (id) => {

    await axios.put(
      `http://127.0.0.1:8000/verification/approve/${id}`
    );

    fetchVerifications();
  };

  const rejectVerification = async (id) => {

    await axios.put(
      `http://127.0.0.1:8000/verification/reject/${id}`
    );

    fetchVerifications();
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-8">
        <h1 className="text-5xl font-bold">
          Verification Management
        </h1>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Verification Requests
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full border">

              <thead>
                <tr className="bg-slate-200">
                  <th className="p-3">ID</th>
                  <th className="p-3">Company</th>
                  <th className="p-3">Recruiter</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>

                {verifications.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b"
                  >
                    <td className="p-3">{item.id}</td>
                    <td className="p-3">{item.company_name}</td>
                    <td className="p-3">{item.recruiter_name}</td>
                    <td className="p-3">{item.status}</td>

                    <td className="p-3 flex gap-2">

                      <button
                        onClick={() => approveVerification(item.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => rejectVerification(item.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded"
                      >
                        Reject
                      </button>

                    </td>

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

export default Verification;