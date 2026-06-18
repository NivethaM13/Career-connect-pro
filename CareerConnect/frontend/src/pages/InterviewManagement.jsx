
import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function InterviewManagement() {
  const [applicationId, setApplicationId] = useState("");
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewer, setInterviewer] = useState("");
  const [meetingLink, setMeetingLink] = useState("");

  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");
  const [result, setResult] = useState("Pending");

  const [editingId, setEditingId] = useState(null);

  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/interview/"
      );

      setInterviews(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const scheduleInterview = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/interview/schedule",
        {
          application_id: parseInt(applicationId),
          interview_date: interviewDate,
          interview_time: interviewTime,
          interviewer: interviewer,
          meeting_link: meetingLink
        }
      );

      clearForm();

      fetchInterviews();

      alert("Interview Scheduled Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Schedule Interview");

    }
  };

  const updateInterview = async () => {
    try {

      await axios.put(
        `http://127.0.0.1:8000/interview/${editingId}`,
        {
          interview_date: interviewDate,
          interview_time: interviewTime,
          interviewer: interviewer,
          meeting_link: meetingLink,
          status: "Completed",

          notes: notes,
          feedback: feedback,
          result: result
        }
      );

      clearForm();

      fetchInterviews();

      alert("Interview Updated Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Update Interview");

    }
  };

  const deleteInterview = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/interview/${id}`
      );

      fetchInterviews();

      alert("Interview Deleted Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Delete Interview");

    }
  };

  const clearForm = () => {
    setApplicationId("");
    setInterviewDate("");
    setInterviewTime("");
    setInterviewer("");
    setMeetingLink("");

    setNotes("");
    setFeedback("");
    setResult("Pending");

    setEditingId(null);
  };

  const editInterview = (interview) => {
    setEditingId(interview.id);

    setApplicationId(interview.application_id);
    setInterviewDate(interview.interview_date);
    setInterviewTime(interview.interview_time);
    setInterviewer(interview.interviewer);
    setMeetingLink(interview.meeting_link);

    setNotes(interview.notes || "");
    setFeedback(interview.feedback || "");
    setResult(interview.result || "Pending");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Interview Management
        </h1>

        <p className="mt-2 text-lg">
          Schedule and manage candidate interviews.
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white p-8 rounded-3xl shadow-xl mt-6">

          <h2 className="text-3xl font-bold mb-6">
            {editingId
              ? "Update Interview"
              : "Schedule Interview"}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="number"
              placeholder="Application ID"
              value={applicationId}
              onChange={(e) =>
                setApplicationId(e.target.value)
              }
              className="border p-4 rounded-xl"
              disabled={editingId}
            />

            <input
              type="date"
              value={interviewDate}
              onChange={(e) =>
                setInterviewDate(e.target.value)
              }
              className="border p-4 rounded-xl"
            />

            <input
              type="time"
              value={interviewTime}
              onChange={(e) =>
                setInterviewTime(e.target.value)
              }
              className="border p-4 rounded-xl"
            />

            <input
              type="text"
              placeholder="Interviewer Name"
              value={interviewer}
              onChange={(e) =>
                setInterviewer(e.target.value)
              }
              className="border p-4 rounded-xl"
            />

          </div>

          <textarea
            placeholder="Meeting Link"
            value={meetingLink}
            onChange={(e) =>
              setMeetingLink(e.target.value)
            }
            className="w-full border p-4 rounded-xl mt-4"
          />

          <textarea
            placeholder="Interview Notes"
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
            className="w-full border p-4 rounded-xl mt-4"
          />

          <textarea
            placeholder="Interview Feedback"
            value={feedback}
            onChange={(e) =>
              setFeedback(e.target.value)
            }
            className="w-full border p-4 rounded-xl mt-4"
          />

          <select
            value={result}
            onChange={(e) =>
              setResult(e.target.value)
            }
            className="w-full border p-4 rounded-xl mt-4"
          >
            <option value="Pending">Pending</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
            <option value="Hold">Hold</option>
          </select>

          {editingId ? (

            <div className="flex gap-4 mt-6">

              <button
                onClick={updateInterview}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-xl"
              >
                Update Interview
              </button>

              <button
                onClick={clearForm}
                className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-xl"
              >
                Cancel
              </button>

            </div>

          ) : (

            <button
              onClick={scheduleInterview}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
            >
              Schedule Interview
            </button>

          )}

        </div>

        <div className="mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Scheduled Interviews
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {interviews.map((interview) => (

              <div
                key={interview.id}
                className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
              >

                <h3 className="text-xl font-bold">
                  Interview #{interview.id}
                </h3>

                <p className="mt-3">
                  Application ID: {interview.application_id}
                </p>

                <p>Date: {interview.interview_date}</p>

                <p>Time: {interview.interview_time}</p>

                <p>
                  Interviewer: {interview.interviewer}
                </p>

                <p className="mt-2">
                  <strong>Notes:</strong> {interview.notes}
                </p>

                <p className="mt-2">
                  <strong>Feedback:</strong> {interview.feedback}
                </p>

                <p className="mt-2">
                  <strong>Result:</strong> {interview.result}
                </p>

                <a
                  href={interview.meeting_link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 block mt-2 break-all"
                >
                  Join Meeting
                </a>

                <span className="inline-block mt-4 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  {interview.status}
                </span>

                <div className="flex gap-2 mt-6">

                  <button
                    onClick={() =>
                      editInterview(interview)
                    }
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteInterview(interview.id)
                    }
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default InterviewManagement;

