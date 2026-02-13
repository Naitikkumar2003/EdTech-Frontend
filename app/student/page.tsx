"use client";

import { useEffect, useState } from "react";
import { Clock, Play } from "lucide-react";
import { useRouter } from "next/navigation";

interface Option {
  id: number;
  text: string;
}

interface Quiz {
  id: number;
  className: string;
  question: string;
  options: Option[];
}

export default function StudentPage() {

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:8080/student/quizzes",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        setQuizzes(data);

      } catch (error) {
        console.error("Failed to fetch quizzes");
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  if (loading) {
    return <div className="p-10 text-black">Loading quizzes...</div>;
  }

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-black mb-2">
        Available Quizzes
      </h1>

      <p className="text-gray-600 mb-8">
        Attempt quizzes to test your knowledge.
      </p>

      {quizzes.length === 0 && (
        <div className="text-gray-500">
          No quizzes available for your class.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold text-black mb-2">
              {quiz.question}
            </h2>

            <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
              <Clock size={14} />
              {quiz.options.length} Questions
            </div>

            <button
              onClick={() => router.push(`/student/quiz/${quiz.id}`)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition"
            >
              <Play size={16} />
              Start Quiz
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}
