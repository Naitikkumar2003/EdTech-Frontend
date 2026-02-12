"use client";

import { useState, useEffect } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import AddQuizComponent from "../components/AddQuizForm";

interface Option {
  id: number;
  text: string;
}

interface Quiz {
  id: number;
  className: string;
  question: string;
  options: Option[];
  correctOptionId: number;
  updatedAt: string;
}

export default function QuizPage() {
  const router = useRouter();

  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: 1,
      className: "Class 10",
      question: "What is the SI unit of electric current?",
      options: [
        { id: 1, text: "Volt" },
        { id: 2, text: "Ampere" },
        { id: 3, text: "Ohm" },
        { id: 4, text: "Watt" },
      ],
      correctOptionId: 2,
      updatedAt: "2 days ago",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role?.includes("ADMIN")) {
      router.push("/");
    }
  }, []);

  const deleteQuiz = (id: number) => {
    setQuizzes(quizzes.filter((q) => q.id !== id));
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Quiz Management
        </h1>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          <Plus size={18} />
          Create New Quiz
        </button>
      </div>

      {/* QUIZ GRID */}
      <div className="grid md:grid-cols-2 gap-8">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-2xl shadow-md p-6 border"
          >
            <div className="flex justify-between mb-4">
              <span className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full">
                {quiz.className}
              </span>

              <Trash2
                onClick={() => deleteQuiz(quiz.id)}
                className="cursor-pointer text-gray-500 hover:text-red-600"
                size={18}
              />
            </div>

            <h3 className="text-lg font-semibold mb-4">
              {quiz.question}
            </h3>

            <div className="space-y-2">
              {quiz.options.map((opt) => (
                <div
                  key={opt.id}
                  className={`px-4 py-2 rounded-lg border ${
                    opt.id === quiz.correctOptionId
                      ? "bg-green-100 border-green-300 text-green-700"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  {opt.text}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ADD QUIZ MODAL */}
      {showForm && (
        <AddQuizComponent
          onClose={() => setShowForm(false)}
          onAdd={(newQuiz) => {
            setQuizzes([...quizzes, newQuiz]);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}
