import { useState } from "react";
import NavigationButtons from "../components/NavigationButtons";

function AICareerAssistant() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const getAdvice = () => {

    const text = question.toLowerCase();

    if (text.includes("resume")) {
      setAnswer(
        "Keep your resume concise, highlight achievements, and include relevant skills."
      );
    }
    else if (text.includes("interview")) {
      setAnswer(
        "Practice common interview questions and prepare examples from your experience."
      );
    }
    else if (text.includes("skill")) {
      setAnswer(
        "Focus on Python, SQL, React, Communication Skills, and Problem Solving."
      );
    }
    else if (text.includes("career")) {
      setAnswer(
        "Set clear career goals, continue learning, and build industry experience."
      );
    }
    else {
      setAnswer(
        "Continue improving your skills and stay active in job applications."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 text-white p-8">
        <h1 className="text-5xl font-bold">
          AI Career Assistant
        </h1>

        <p className="mt-2">
          Career guidance, interview tips and resume suggestions.
        </p>
      </div>

      <div className="max-w-5xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Ask Career Questions
          </h2>

          <textarea
            rows="5"
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
            placeholder="Ask about resume, interview, skills, career..."
            className="w-full border p-4 rounded-xl"
          />

          <button
            onClick={getAdvice}
            className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-xl"
          >
            Get Advice
          </button>

          {answer && (

            <div className="mt-6 bg-slate-100 p-6 rounded-2xl">

              <h3 className="text-xl font-bold mb-3">
                AI Suggestion
              </h3>

              <p>
                {answer}
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default AICareerAssistant;