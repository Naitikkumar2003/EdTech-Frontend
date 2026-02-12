"use client";

import { Clock, Play } from "lucide-react";

export default function StudentPage() {
  return (
    <div>

      <h1 className="text-3xl font-bold text-black mb-2">
        Available Quizzes
      </h1>

      <p className="text-gray-600 mb-8">
        Attempt quizzes to test your knowledge.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Quiz Card 1 */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-black mb-2">
            Quadratic Equations Practice
          </h2>

          <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
            <Clock size={14} />
            30 mins • 20 Questions
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition">
            <Play size={16} />
            Start Quiz
          </button>
        </div>

        {/* Quiz Card 2 */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-black mb-2">
            Life Processes Mastery
          </h2>

          <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
            <Clock size={14} />
            25 mins • 15 Questions
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition">
            <Play size={16} />
            Start Quiz
          </button>
        </div>

        {/* Quiz Card 3 */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-black mb-2">
            Grammar & Vocabulary Test
          </h2>

          <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
            <Clock size={14} />
            20 mins • 10 Questions
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition">
            <Play size={16} />
            Start Quiz
          </button>
        </div>

      </div>
    </div>
  );
}
