"use client";


import { Plus, Upload,Trash2  } from "lucide-react";

export default function SyllabusPage() {
  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        {/* Left Title */}
        <div>
          <h1 className="text-3xl font-bold text-black">
            Syllabus Management
          </h1>
          <p className="text-black">
            Manage curriculum subjects and study materials for Class 8–12.
          </p>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-4">

          {/* Add Subject */}
          <button className="flex items-center gap-2 px-5 py-2 rounded-xl border border-gray-300 text-black font-medium hover:bg-gray-100 transition">
            <Plus size={18} />
            Add Subject
          </button>

          {/* Upload Material */}
          <button className="flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
            <Upload size={18} />
            Upload Material
          </button>

        </div>

      </div>
      {/* Main Layout */}
<div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">

  {/* LEFT PANEL */}
  <div className="space-y-6">

    {/* Select Class Card */}
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-black font-semibold mb-4">
        Select Class
      </h3>

      <div className="space-y-3">

        {/* Class 8 */}
        <div className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-100 transition">
          <span className="text-black font-medium">Class 8</span>
        </div>

        {/* Class 9 */}
        <div className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-100 transition">
          <span className="text-black font-medium">Class 9</span>
        </div>

        {/* Class 10 (Active Example) */}
        <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-blue-600 text-white cursor-pointer">
          <span className="font-semibold">Class 10</span>
        </div>

      </div>
    </div>


    {/* Subjects Card */}
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-black font-semibold mb-4">
        Class 10 Subjects
      </h3>

      <div className="space-y-3">

        <div className="px-4 py-3 rounded-xl bg-gray-100">
          <span className="text-black font-medium">
            Mathematics
          </span>
        </div>

        <div className="px-4 py-3 rounded-xl bg-gray-100">
          <span className="text-black font-medium">
            Science
          </span>
        </div>

      </div>
    </div>

  </div>


  {/* RIGHT PANEL */}
  <div className="bg-white rounded-2xl shadow-sm p-6">

    {/* Class Heading */}
        <div className="flex items-center justify-between mb-6">

            <h3 className="text-xl font-semibold text-black">
                Class 10 Study Materials
            </h3>

            <div className="relative">
                <input
                type="text"
                placeholder="Search materials..."
                className="w-72 px-4 py-2 pl-10 rounded-xl 
                            border border-gray-300 
                            text-black placeholder-gray-500
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute left-3 top-2.5 text-gray-500">
                🔍
                </span>
            </div>

        </div>

    {/* Table Header */}
    <div className="grid grid-cols-[1fr_2fr_100px_140px_100px] px-4 py-3 bg-gray-50 rounded-lg font-semibold text-black">
      <div>Subject</div>
      <div>File Name</div>
      <div>Size</div>
      <div>Uploaded</div>
      <div className="text-center">Actions</div>
    </div>

    {/* Row 1 */}
    <div className="grid grid-cols-[1fr_2fr_100px_140px_100px] px-4 py-4  items-center text-black">
      <div>Mathematics</div>
      <div className="text-blue-600 font-medium">
        Class_10_Maths_Ch1.pdf
      </div>
      <div>2.4 MB</div>
      <div>2025-02-01</div>
            <div className="flex justify-center">
            <Trash2
                size={18}
                className="text-gray-600 cursor-pointer hover:text-red-600 transition"
            />
            </div>
    </div>

    {/* Row 2 */}
    <div className="grid grid-cols-[1fr_2fr_100px_140px_100px] px-4 py-4 items-center text-black">
      <div>Science</div>
      <div className="text-blue-600 font-medium">
        Science_Notes_Physics.pdf
      </div>
      <div>4.1 MB</div>
      <div>2025-02-03</div>
      <div className="flex justify-center">
            <Trash2
                size={18}
                className="text-gray-600 cursor-pointer hover:text-red-600 transition"
            />
        </div>

    </div>

  </div>

</div>


    </div>
  );
}
