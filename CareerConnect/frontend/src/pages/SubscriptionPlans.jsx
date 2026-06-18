import { useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function SubscriptionPlans() {

  const [userId, setUserId] = useState("");

  const subscribe = async (
    plan,
    price,
    duration
  ) => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/subscription/create",
        {
          user_id: Number(userId),
          plan_name: plan,
          price: price,
          duration: duration
        }
      );

      alert(
        `${plan} Plan Activated Successfully`
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-600 text-white p-8">
        <h1 className="text-5xl font-bold">
          Subscription Plans
        </h1>

        <p className="mt-2">
          Choose the best plan for your recruitment needs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-6 mt-6">

          <input
            type="number"
            placeholder="User ID"
            value={userId}
            onChange={(e) =>
              setUserId(e.target.value)
            }
            className="w-full border p-3 rounded-xl"
          />

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-3xl font-bold">
              Free
            </h2>

            <p className="text-4xl font-bold mt-4">
              ₹0
            </p>

            <ul className="mt-6 space-y-2">
              <li>✓ 5 Job Posts</li>
              <li>✓ Basic Listing</li>
            </ul>

            <button
              onClick={() =>
                subscribe(
                  "Free",
                  0,
                  "30 Days"
                )
              }
              className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl"
            >
              Choose Plan
            </button>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border-4 border-blue-600">

            <h2 className="text-3xl font-bold">
              Premium
            </h2>

            <p className="text-4xl font-bold mt-4">
              ₹999
            </p>

            <ul className="mt-6 space-y-2">
              <li>✓ 50 Job Posts</li>
              <li>✓ Featured Jobs</li>
              <li>✓ Priority Listing</li>
            </ul>

            <button
              onClick={() =>
                subscribe(
                  "Premium",
                  999,
                  "30 Days"
                )
              }
              className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
            >
              Choose Plan
            </button>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-3xl font-bold">
              Enterprise
            </h2>

            <p className="text-4xl font-bold mt-4">
              ₹4999
            </p>

            <ul className="mt-6 space-y-2">
              <li>✓ Unlimited Jobs</li>
              <li>✓ Featured Jobs</li>
              <li>✓ Priority Support</li>
            </ul>

            <button
              onClick={() =>
                subscribe(
                  "Enterprise",
                  4999,
                  "30 Days"
                )
              }
              className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-xl"
            >
              Choose Plan
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SubscriptionPlans;