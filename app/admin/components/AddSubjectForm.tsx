"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface Props {
  selectedClass: string | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AddSubjectForm({selectedClass,onSuccess, onCancel,}: Props) {

  const [subjectName, setSubjectName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
  const classId = Number(selectedClass?.split(" ")[1]);
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(
      `http://localhost:8080/admin/addsubject?classId=${classId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: subjectName,
        }),
      }
    );

    console.log("Status:", response.status);

    const text = await response.text();
    console.log("Backend response:", text);

    if (!response.ok) {
      throw new Error(text);
    }

    console.log("Subject created successfully");

  } catch (error) {
    console.log("Error:", error);
  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl relative">

        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-gray-400 hover:text-black"
        >
          <X size={18} />
        </button>

        <h2 className="text-xl font-bold text-black mb-6">
          Add Subject {selectedClass && `to ${selectedClass}`}
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <input
          type="text"
          placeholder="Enter subject name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                     text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleSubmit}
          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl 
                     font-semibold hover:bg-blue-700 transition"
        >
          Create Subject
        </button>

      </div>
    </div>
  );
}
