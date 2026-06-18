import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function BusinessIntelligence() {

  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/business-intelligence/"
      );

      setMetrics(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-emerald-700 to-cyan-700 text-white p-8">
        <h1 className="text-5xl font-bold">
          Business Intelligence Dashboard
        </h1>

        <p className="mt-2">
          Advanced business analytics and reporting.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="grid md:grid-cols-3 gap-6 mt-6">

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3 className="text-gray-500">
              Total Metrics
            </h3>

            <p className="text-4xl font-bold mt-2">
              {metrics.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3 className="text-gray-500">
              Revenue Metrics
            </h3>

            <p className="text-4xl font-bold mt-2">
              {
                metrics.filter(
                  item => item.category === "Revenue"
                ).length
              }
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <h3 className="text-gray-500">
              User Metrics
            </h3>

            <p className="text-4xl font-bold mt-2">
              {
                metrics.filter(
                  item => item.category === "Users"
                ).length
              }
            </p>
          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Business Metrics
          </h2>

          <table className="w-full border">

            <thead>
              <tr className="bg-slate-200">
                <th className="p-3">ID</th>
                <th className="p-3">Metric Name</th>
                <th className="p-3">Value</th>
                <th className="p-3">Category</th>
              </tr>
            </thead>

            <tbody>

              {metrics.map((metric) => (

                <tr
                  key={metric.id}
                  className="border-b"
                >
                  <td className="p-3">
                    {metric.id}
                  </td>

                  <td className="p-3">
                    {metric.metric_name}
                  </td>

                  <td className="p-3">
                    {metric.metric_value}
                  </td>

                  <td className="p-3">
                    {metric.category}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default BusinessIntelligence;