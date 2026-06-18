import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Messages() {

  const [messages, setMessages] = useState([]);

  const [formData, setFormData] = useState({
    sender_id: "",
    receiver_id: "",
    message: ""
  });

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/message/"
      );

      setMessages(response.data);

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

  const sendMessage = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/message/send",
        formData
      );

      setFormData({
        sender_id: "",
        receiver_id: "",
        message: ""
      });

      fetchMessages();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteMessage = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/message/${id}`
      );

      fetchMessages();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-cyan-700 via-blue-600 to-indigo-700 text-white p-8">
        <h1 className="text-5xl font-bold">
          Messages Center
        </h1>

        <p className="mt-2">
          Candidate ↔ Recruiter Communication
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Send Message
          </h2>

          <form
            onSubmit={sendMessage}
            className="space-y-4"
          >

            <input
              type="number"
              name="sender_id"
              placeholder="Sender ID"
              value={formData.sender_id}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="number"
              name="receiver_id"
              placeholder="Receiver ID"
              value={formData.receiver_id}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              required
            />

            <textarea
              name="message"
              placeholder="Type your message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              rows="4"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl"
            >
              Send Message
            </button>

          </form>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Message History
          </h2>

          <div className="space-y-4">

            {messages.map((msg) => (

              <div
                key={msg.id}
                className="border rounded-2xl p-5"
              >

                <p>
                  <strong>From:</strong> {msg.sender_id}
                </p>

                <p>
                  <strong>To:</strong> {msg.receiver_id}
                </p>

                <p className="mt-2">
                  {msg.message}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Status: {msg.status}
                </p>

                <button
                  onClick={() =>
                    deleteMessage(msg.id)
                  }
                  className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Messages;