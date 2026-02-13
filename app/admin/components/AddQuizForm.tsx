"use client";

import { useState } from "react";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddQuizComponent({ onClose, onSuccess }: Props) {

  const [question, setQuestion] = useState("");
  const [className, setClassName] = useState("Class 10");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(0);

  const handleSubmit = async () => {
    if (!question || options.some((o) => !o)) {
      alert("Fill all fields");
      return;
    }

    const token = localStorage.getItem("token");

    await fetch("http://localhost:8080/admin/quiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        className,
        question,
        options,
        correctIndex,
      }),
    });

    onSuccess();
  };

    return (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl p-10">

      {/* HEADER */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-black">
          Create New Quiz
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Add a question with 4 options and select the correct answer.
        </p>
      </div>

      {/* CLASS SELECT */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-black mb-2">
          Select Class
        </label>
        <select
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          className="w-full p-3 rounded-xl border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i} value={`Class ${i + 1}`}>
              Class {i + 1}
            </option>
          ))}
        </select>
      </div>

      {/* QUESTION */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-black mb-2">
          Question
        </label>
        <textarea
          placeholder="Enter your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full p-3 rounded-xl border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* OPTIONS */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-black mb-3">
          Options (Select correct one)
        </label>

        <div className="space-y-4">
          {options.map((opt, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-xl border transition ${
                correctIndex === index
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <input
                type="radio"
                checked={correctIndex === index}
                onChange={() => setCorrectIndex(index)}
                className="accent-blue-600"
              />

              <input
                type="text"
                value={opt}
                placeholder={`Option ${index + 1}`}
                onChange={(e) => {
                  const newOptions = [...options];
                  newOptions[index] = e.target.value;
                  setOptions(newOptions);
                }}
                className="flex-1 bg-transparent outline-none text-black"
              />
            </div>
          ))}
        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex justify-end gap-4 mt-8">
        <button
          onClick={onClose}
          className="px-5 py-2 rounded-xl border border-gray-300 text-black hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="px-6 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Add Quiz
        </button>
      </div>
    </div>
  </div>
);

}
