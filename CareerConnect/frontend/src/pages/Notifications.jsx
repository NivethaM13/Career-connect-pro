import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Notifications() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/notification/"
      );

      setNotifications(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const markAsRead = async (id) => {
    try {

      await axios.put(
        `http://127.0.0.1:8000/notification/${id}`,
        {
          status: "Read"
        }
      );

      fetchNotifications();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotification = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/notification/${id}`
      );

      fetchNotifications();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Notifications
        </h1>

        <p className="mt-2 text-lg opacity-90">
          Stay updated with job applications and interviews.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        <div className="mt-8 space-y-5">

          {notifications.length === 0 ? (

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
              <h2 className="text-2xl font-bold">
                No Notifications Found
              </h2>
            </div>

          ) : (

            notifications.map((notification) => (

              <div
                key={notification.id}
                className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
              >

                <div className="flex justify-between items-start">

                  <div>

                    <h3 className="text-2xl font-bold">
                      {notification.title}
                    </h3>

                    <p className="mt-3 text-gray-700">
                      {notification.message}
                    </p>

                    <div className="mt-4">

                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          notification.status === "Read"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {notification.status}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() =>
                      markAsRead(notification.id)
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
                  >
                    Mark as Read
                  </button>

                  <button
                    onClick={() =>
                      deleteNotification(notification.id)
                    }
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Notifications;