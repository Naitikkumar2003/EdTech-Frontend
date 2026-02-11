import { Trash2 } from "lucide-react";

export default function AdminPage() {

  return (
    <div>

      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl text-black font-bold">
            Admin Management
          </h1>
          <p className="text-gray-600">
            Manage your team of content managers and editors.
          </p>
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          + Add New Admin
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

        {/* Table Header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_80px] bg-gray-50 px-6 py-4 font-semibold text-gray-700">
          <div>Email Address</div>
          <div>Role</div>
          <div>Created Date</div>
          <div>Actions</div>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-[2fr_1fr_1fr_80px] px-6 py-4 border-t items-center">

            {/* Email */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                A
                </div>
                <span className="text-black font-medium">
                aryan@cbse-ai.com
                </span>
            </div>

            {/* Role */}
            <div>
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                Super Admin
                </span>
            </div>

            {/* Date */}
            <div className="text-black">
                2025-01-15
            </div>

            {/* Action */}
            <div className="flex justify-center">
                <Trash2
                size={18}
                className="cursor-pointer text-gray-600 hover:text-red-500 transition"
                />
            </div>

        </div>



        {/* Row 2 */}
        <div className="grid grid-cols-[2fr_1fr_1fr_80px] px-6 py-4 border-t items-center">

            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                P
                </div>
                <span className="text-black font-medium">
                priya@cbse-ai.com
                </span>
            </div>

            <div>
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                Content Manager
                </span>
            </div>

            <div className="text-black">
                2025-02-01
            </div>

            <div className="flex justify-center">
                <Trash2
                size={18}
                className="cursor-pointer text-gray-600 hover:text-red-500 transition"
                />
            </div>

            </div>


      </div>

    </div>
  );
}
