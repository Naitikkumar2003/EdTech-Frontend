"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface Option {
  id: number;
  text: string;
}

interface Quiz {
  id: number;
  question: string;
  options: Option[];
  correctOptionId: number; // for now
}

export default function AttemptQuizPage() {

  const { id } = useParams();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:8080/student/quiz/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      setQuiz(data);
    };

    fetchQuiz();
  }, [id]);

  if (!quiz) {
    return <div className="p-10 text-gray-900">Loading...</div>;
  }

  const handleSubmit = () => {
    if (selectedOption === null) {
      alert("Please select an option");
      return;
    }

    if (selectedOption === quiz.correctOptionId) {
      setScore(1);
    } else {
      setScore(0);
    }
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen text-gray-900">

      <h1 className="text-2xl font-bold mb-6">
        {quiz.question}
      </h1>

      <div className="space-y-4">
        {quiz.options.map((option) => (
          <div
            key={option.id}
            onClick={() => setSelectedOption(option.id)}
            className={`p-4 rounded-xl border cursor-pointer transition ${
              selectedOption === option.id
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 bg-white"
            }`}
          >
            {option.text}
          </div>
        ))}
      </div>

      {score === null ? (
        <button
          onClick={handleSubmit}
          className="mt-8 bg-blue-600 text-white px-6 py-2 rounded-xl"
        >
          Submit
        </button>
      ) : (
        <div className="mt-8 p-6 rounded-2xl bg-white shadow-md">

          {score === 1 ? (
            <div className="text-green-600 text-xl font-semibold">
              ✅ Correct! Your Score: 1/1
            </div>
          ) : (
            <div className="text-red-600 text-xl font-semibold">
              ❌ Wrong Answer. Your Score: 0/1
            </div>
          )}

        </div>
      )}

    </div>
  );
}
