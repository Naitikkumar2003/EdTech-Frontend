"use client";

import { useState } from "react";
import { Mail, MapPin, Save } from "lucide-react";

export default function StudentProfile() {
  const [fatherName, setFatherName] = useState("");
  const [fatherPhone, setFatherPhone] = useState("");
  const [homeAddress, setHomeAddress] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login again.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(
        "http://localhost:8080/student/profile-update",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fatherName,
            fatherPhone,
            homeAddress,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      setMessage("Profile updated successfully ");
    } catch (error) {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-8 text-black">

      {/* LEFT CARD */}
      <div className="col-span-1 bg-white rounded-2xl shadow p-6">
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-xl bg-gray-200 mb-4"></div>
          <h2 className="text-xl font-semibold">
            Student Name
          </h2>
          <p className="text-sm text-gray-600">
            Class Student
          </p>
        </div>

        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <Mail size={16} />
            <span>student@email.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{homeAddress || "Location not set"}</span>
          </div>
        </div>

        <div className="mt-6 bg-blue-900 text-white rounded-xl p-4">
          <p className="text-xs">Student ID</p>
          <p className="text-lg font-bold tracking-wider">
            STU0001
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="col-span-2 bg-white rounded-2xl shadow p-8">

        <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="font-medium text-blue-700">
            Account Managed by School
          </p>
          <p className="text-sm text-blue-600">
            Academic details are controlled by admin.
          </p>
        </div>

        <h3 className="text-sm font-semibold text-gray-500 mb-4">
          PARENT / GUARDIAN DETAILS
        </h3>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium">
              Father's Name
            </label>
            <input
              value={fatherName}
              onChange={(e) => setFatherName(e.target.value)}
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Father's Phone
            </label>
            <input
              value={fatherPhone}
              onChange={(e) => setFatherPhone(e.target.value)}
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="col-span-2">
            <label className="text-sm font-medium">
              Home Address
            </label>
            <textarea
              value={homeAddress}
              onChange={(e) => setHomeAddress(e.target.value)}
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
              rows={4}
            />
          </div>
        </div>

        <div className="flex justify-end mt-8">
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
          >
            <Save size={18} />
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </div>

        {message && (
          <p className="mt-4 text-sm text-center text-green-600">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
