import React, { useEffect, useState } from "react";
import questionsData from "../Api/Quiz.json";
import Loading from "./Loading";

// ------------------- Pre Quiz Login -------------------
const PreQuizLogin = ({ onLogin }) => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !password.trim()) {
      showMessage("⚠ Please fill in all required fields!", "error");
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (registeredUsers.length === 0) {
      showMessage(
        "⚠ No registered users found. Please register first!",
        "error"
      );
      return;
    }

    const foundUser = registeredUsers.find(
      (user) =>
        user.name.trim() === name.trim() &&
        user.password.trim() === password.trim()
    );

    if (foundUser) {
      showMessage(`✅ Welcome ${foundUser.name}`, "success");
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      setTimeout(() => onLogin(foundUser.name), 1000);
    } else {
      showMessage("❌ Invalid credentials! Please try again.", "error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <form className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-lg border border-gray-300 dark:border-gray-700 p-6 sm:p-8 md:p-10 w-full max-w-md space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-800 dark:text-white text-center">
          Start Quiz
        </h1>

        {message.text && (
          <div
            className={`p-2 rounded text-center font-semibold ${
              message.type === "success"
                ? "bg-green-200 text-green-800"
                : "bg-red-200 text-red-800"
            }`}
          >
            {message.text}
          </div>
        )}

        <input
          type="text"
          placeholder="Your Name"
          autoComplete="new-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 border border-gray-400 dark:border-gray-700 rounded-lg shadow-sm dark:shadow-none dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border border-gray-400 dark:border-gray-700 rounded-lg shadow-sm dark:shadow-none dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <div className="flex justify-center">
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-1/2 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition"
          >
            Start Quiz
          </button>
        </div>
      </form>
    </div>
  );
};

// ------------------- Instructions Page -------------------
const Instructions = ({ onStart, user }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-lg border border-gray-300 dark:border-gray-700 p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-4 text-center dark:text-white">
          Quiz Instructions
        </h1>
        <p className="mb-3 text-gray-700 dark:text-gray-300">
          👋 Welcome <span className="font-bold">{user}</span>, please read the
          instructions carefully:
        </p>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 mb-6">
          <li>Total Questions: 30</li>
          <li>Each attempt will show a different set of questions</li>
          <li>Time Limit: 04 minutes</li>
          <li>Once submitted, you cannot change answers</li>
          <li>Do not refresh the page during the quiz</li>
          <li>Each correct answer = 1 point, wrong = 0 points</li>
          <li>You can attempt the quiz multiple times</li>
          <li>Focus on accuracy and speed ⏳</li>
        </ul>
        <div className="text-center">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              onStart();
            }}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg font-semibold transition"
          >
            Start
          </button>
        </div>
      </div>
    </div>
  );
};

// ------------------- Main Quiz App -------------------
const QuizApp = () => {
  const [user, setUser] = useState(null);
  const [step, setStep] = useState("login"); // login → instructions → quiz
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(240);
  const [submitted, setSubmitted] = useState(false);

  // Track attempt number
  const [attempt, setAttempt] = useState(() => {
    const stored = parseInt(localStorage.getItem("attempt") || "0");
    return stored;
  });

  useEffect(() => {
    if (step !== "quiz") return;

    // Determine question slice
    let start = 0,
      end = 0;
    if (attempt % 5 === 0) {
      start = 0;
      end = 30;
    } else if (attempt % 5 === 1) {
      start = 30;
      end = 60;
    } else if (attempt % 5 === 2) {
      start = 60;
      end = 90;
    } else if (attempt % 5 === 3) {
      start = 90;
      end = 100;
    } else {
      start = 0;
      end = 30;
    }

    const qs = questionsData.slice(start, end).map((q) => {
      const options = [...q.incorrect_answers];
      options.splice(
        Math.floor(Math.random() * (options.length + 1)),
        0,
        q.correct_answer
      );
      return { ...q, options };
    });

    setQuestions(qs);
    setLoading(false);
  }, [step, attempt]);

  useEffect(() => {
    if (loading || !user || submitted || step !== "quiz") return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, loading, user, submitted, step]);

  const handleAnswer = (qIndex, option) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: option }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    localStorage.setItem("attempt", attempt + 1); // save attempt
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!user)
    return (
      <PreQuizLogin
        onLogin={(u) => {
          setUser(u);
          setStep("instructions");
        }}
      />
    );

  if (step === "instructions")
    return <Instructions user={user} onStart={() => setStep("quiz")} />;

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-600 dark:text-gray-400">
        <Loading />
      </div>
    );

  if (submitted) {
    const score = questions.reduce(
      (acc, q, idx) => acc + (answers[idx] === q.correct_answer ? 1 : 0),
      0
    );
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-lg border border-gray-300 dark:border-gray-700 p-6 sm:p-8 md:p-10 w-full max-w-md text-center">
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 dark:text-white">
            Quiz Result
          </h1>
          <p className="text-lg mb-2 dark:text-gray-300">Name: {user}</p>
          <p className="text-lg mb-4 dark:text-gray-300">
            Score: {score} / {questions.length}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg font-semibold transition"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 md:p-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800 dark:text-white text-center">
        Quiz App
      </h1>

      {/* Fixed Timer */}
      <div className="w-full max-w-5xl mb-4 sticky top-0 z-50 bg-gray-100 dark:bg-gray-900 p-3 rounded-lg shadow">
        <p className="text-lg font-semibold text-center dark:text-white">
          Time Left: {formatTime(timeLeft)}
        </p>
      </div>

      <div className="w-full max-w-5xl space-y-6">
        {questions.map((q, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-lg border border-gray-300 dark:border-gray-700 p-4 sm:p-6 md:p-8"
          >
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-700 dark:text-white mb-4">
              Q{index + 1}. {q.question}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((option, i) => (
                <li
                  key={i}
                  onClick={() => handleAnswer(index, option)}
                  className={`border border-gray-400 dark:border-gray-700 rounded-lg px-4 py-2 cursor-pointer transition transform hover:scale-105 shadow-sm dark:shadow-none
                    ${
                      answers[index] === option
                        ? "bg-green-300 dark:bg-green-600"
                        : "bg-gray-50 dark:bg-gray-700 hover:bg-green-100 dark:hover:bg-green-600"
                    } text-gray-800 dark:text-white`}
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={Object.keys(answers).length !== questions.length}
        className={`mt-6 py-2 px-6 rounded-lg font-semibold transition w-full max-w-xs text-center ${
          Object.keys(answers).length === questions.length
            ? "bg-green-500 hover:bg-green-600 text-white"
            : "bg-gray-400 text-gray-200 cursor-not-allowed"
        }`}
      >
        Submit Quiz
      </button>
    </div>
  );
};

export default QuizApp;
