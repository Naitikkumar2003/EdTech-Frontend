"use client";

import { ReactNode, useState } from "react";
import { LogOut, BookOpen, FileText, Menu, Bell, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StudentLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <div
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-white shadow-md p-6 flex flex-col transition-all duration-300`}
      >
        {/* Top */}
        <div className="flex items-center justify-between mb-10">
          {!collapsed && (
            <h1 className="text-xl font-bold text-black">
              🎓 Student Hub
            </h1>
          )}
          <Menu
            size={20}
            className="cursor-pointer text-black"
            onClick={() => setCollapsed(!collapsed)}
          />
        </div>

        {/* Menu */}
        <ul className="space-y-4 flex-1">

          <li>
            <Link
              href="/student"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition font-semibold
                ${
                  pathname === "/student"
                    ? "bg-blue-100 text-blue-600"
                    : "text-black hover:bg-gray-100"
                }
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <BookOpen size={18} />
              {!collapsed && "Quizzes"}
            </Link>
          </li>

          <li>
            <Link
              href="/student/materials"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition font-semibold
                ${
                  pathname === "/student/materials"
                    ? "bg-blue-100 text-blue-600"
                    : "text-black hover:bg-gray-100"
                }
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <FileText size={18} />
              {!collapsed && "Syllabus / Materials"}
            </Link>
          </li>

        </ul>

        {/* Logout */}
        <div
          className={`flex items-center gap-2 text-red-500 cursor-pointer hover:text-red-600 transition font-semibold
            ${collapsed ? "justify-center" : ""}
          `}
        >
          <LogOut size={18} />
          {!collapsed && "Logout"}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <div className="h-16 bg-white shadow-sm flex items-center justify-between px-8">

          {/* Search */}
          <input
            type="text"
            placeholder="Search study material..."
            className="w-96 px-4 py-2 rounded-lg 
                       border border-gray-300 
                       text-black placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Right Section */}
          <div className="flex items-center gap-6">

            <Bell size={20} className="text-gray-700" />
            <Settings size={20} className="text-gray-700" />

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                R
              </div>
              <div>
                <p className="text-sm font-semibold text-black">
                  Rahul Kumar
                </p>
                <p className="text-xs text-gray-500">
                  Class 10
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-10 bg-gray-100">
          {children}
        </div>

      </div>
    </div>
  );
}
