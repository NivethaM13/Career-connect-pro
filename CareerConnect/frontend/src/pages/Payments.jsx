import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Payments() {

  const [payments, setPayments] = useState([]);

  const [formData, setFormData] = useState({
    user_id: "",
    subscription_id: "",
    amount: "",
    payment_method: "",
    transaction_id: "",
    invoice_number: ""
  });

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/payment/"
      );

      setPayments(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const createPayment = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/payment/create",
        formData
      );

      fetchPayments();

      setFormData({
        user_id: "",
        subscription_id: "",
        amount: "",
        payment_method: "",
        transaction_id: "",
        invoice_number: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 text-white p-8">
        <h1 className="text-5xl font-bold">
          Payments & Billing
        </h1>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Create Payment
          </h2>

          <form
            onSubmit={createPayment}
            className="grid md:grid-cols-2 gap-4"
          >

            <input
              type="number"
              name="user_id"
              placeholder="User ID"
              value={formData.user_id}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            <input
              type="number"
              name="subscription_id"
              placeholder="Subscription ID"
              value={formData.subscription_id}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            <input
              type="text"
              name="payment_method"
              placeholder="Payment Method"
              value={formData.payment_method}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            <input
              type="text"
              name="transaction_id"
              placeholder="Transaction ID"
              value={formData.transaction_id}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            <input
              type="text"
              name="invoice_number"
              placeholder="Invoice Number"
              value={formData.invoice_number}
              onChange={handleChange}
              className="border p-3 rounded-xl"
              required
            />

            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-xl"
            >
              Create Payment
            </button>

          </form>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Payment History
          </h2>

          <div className="space-y-4">

            {payments.map((payment) => (

              <div
                key={payment.id}
                className="border rounded-2xl p-5"
              >

                <p>
                  <strong>Invoice:</strong>
                  {" "}
                  {payment.invoice_number}
                </p>

                <p>
                  <strong>Amount:</strong>
                  {" "}
                  ₹{payment.amount}
                </p>

                <p>
                  <strong>Method:</strong>
                  {" "}
                  {payment.payment_method}
                </p>

                <p>
                  <strong>Status:</strong>
                  {" "}
                  {payment.status}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Payments;