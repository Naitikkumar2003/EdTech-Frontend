"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AddAdminForm({ onSuccess, onCancel }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");


  

  const handleSubmit = async () => {
    if (!email || !password || !confirmPassword) {
      setError("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/admin/create-admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email,
          password,
          role: "ADMIN", // 🔥 role fixed here
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create admin");
      }

      setError("");
      onSuccess();
    } catch (err) {
      setError("Failed to create admin");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8 relative">

        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-5 right-5 text-gray-400 hover:text-black transition"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold text-black mb-6">
          Add New Admin
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Email */}
        <div className="mb-5">
          <label className="block text-black font-medium mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Role (Fixed) */}
        <div className="mb-5">
          <label className="block text-black font-medium mb-2">
            Role
          </label>
          <input
            type="text"
            value="Admin"
            disabled
            className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-100 text-black"
          />
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block text-black font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-black font-medium mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Create Account
        </button>

      </div>
    </div>
  );
}
