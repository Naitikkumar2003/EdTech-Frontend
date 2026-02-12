"use client";

import { useState } from "react";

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

interface Props {
  onClose: () => void;
  onAdd: (quiz: Quiz) => void;
}

export default function AddQuizComponent({ onClose, onAdd }: Props) {

  const [question, setQuestion] = useState("");
  const [className, setClassName] = useState("Class 10");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(0);

  const handleSubmit = () => {
    if (!question || options.some((o) => !o)) {
      alert("Fill all fields");
      return;
    }

    const newQuiz: Quiz = {
      id: Date.now(),
      className,
      question,
      options: options.map((opt, i) => ({
        id: i + 1,
        text: opt,
      })),
      correctOptionId: correctIndex + 1,
      updatedAt: "Just now",
    };

    onAdd(newQuiz);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 text-black">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg">

        <h2 className="text-xl font-semibold mb-6">
          Create Quiz
        </h2>

        <select
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          className="w-full mb-4 p-2 border rounded-lg"
        >
         
          <option>Class 1</option>
          <option>Class 2</option>
          <option>Class 3</option>
          <option>Class 4</option>
          <option>Class 5</option>
          <option>Class 6</option>
          <option>Class 7</option>
          <option>Class 8</option>
          <option>Class 9</option>
          <option>Class 10</option>
          <option>Class 11</option>
          <option>Class 12</option>
        </select>

        <textarea
          placeholder="Enter question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <div className="space-y-3 mb-4">
          {options.map((opt, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type="radio"
                checked={correctIndex === index}
                onChange={() => setCorrectIndex(index)}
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
                className="flex-1 p-2 border rounded-lg"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
