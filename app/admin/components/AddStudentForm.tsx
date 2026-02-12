"use client";

import { useState } from "react";
import { UserPlus, Send } from "lucide-react";

interface Props {
  onSuccess: () => void;
}

export default function AddStudentForm({ onSuccess }: Props) {

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [className, setClassName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!fullname || !email || !password || !className || !schoolName) {
      setError("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/admin/create_student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            fullName: fullname,
            email: email,
            password: password,
            className: className,
            schoolName: schoolName,
        }),

      });

      if (!response.ok) {
        throw new Error("Failed to create student");
      }

      // Clear form
      setFullname("");
      setEmail("");
      setPassword("");
      setClassName("");
      setSchoolName("");
      setError("");

      onSuccess();

    } catch (err) {
      setError("Failed to create student");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
          <UserPlus size={20} />
        </div>

        <h2 className="text-xl font-semibold text-black">
          Add New Student
        </h2>
      </div>

      {error && (
        <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      <form className="space-y-5">

        {/* Full Name */}
        <div>
          <label className="block text-black font-semibold mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            placeholder="Enter full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-black font-semibold mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-black font-semibold mb-2">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Class Dropdown */}
        <div>
          <label className="block text-black font-semibold mb-2">
            Class
          </label>
          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                       text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select class</option>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={`Class ${i + 1}`}>
                Class {i + 1}
              </option>
            ))}
          </select>
        </div>

        {/* School Name */}
        <div>
          <label className="block text-black font-semibold mb-2">
            School Name
          </label>
          <input
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            placeholder="Enter school name"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-xl 
                     font-semibold hover:bg-blue-700 transition 
                     flex items-center justify-center gap-2"
        >
          <Send size={18} />
          Create & Send Credentials
        </button>

      </form>
    </div>
  );
}
