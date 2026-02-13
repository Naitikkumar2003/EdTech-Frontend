"use client";

import { ReactNode, useState } from "react";
import { LogOut, BookOpen, FileText, Menu, Bell, Settings,User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function StudentLayout({
  children,
}: {
  children: ReactNode;
}) {

  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/");
  };

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">

      {/* SIDEBAR */}
      <div
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-white border-r border-gray-200 flex flex-col transition-all duration-300`}
      >

        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
          {!collapsed && (
            <h1 className="text-xl font-bold text-gray-900">
              🎓 Student Hub
            </h1>
          )}

          <Menu
            size={20}
            className="cursor-pointer text-gray-600 hover:text-black"
            onClick={() => setCollapsed(!collapsed)}
          />
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-6 space-y-3">

          <Link
            href="/student"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition
              ${
                pathname === "/student"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }
              ${collapsed ? "justify-center" : ""}
            `}
          >
            <BookOpen size={18} />
            {!collapsed && "Quizzes"}
          </Link>

          <Link
            href="/student/materials"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition
              ${
                pathname === "/student/materials"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }
              ${collapsed ? "justify-center" : ""}
            `}
          >
            <FileText size={18} />
            {!collapsed && "Materials"}
          </Link>

        </div>

        {/* Logout */}
        <div className="px-4 py-6 border-t border-gray-100">
          <div
            onClick={handleLogout}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-500 hover:bg-red-50 cursor-pointer transition
              ${collapsed ? "justify-center" : ""}
            `}
          >
            <LogOut size={18} />
            {!collapsed && "Logout"}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col">

        {/* TOP NAVBAR */}
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">

          <input
            type="text"
            placeholder="Search..."
            className="w-80 px-4 py-2 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <div className="flex items-center gap-6">

            <Bell size={20} className="text-gray-600 hover:text-black cursor-pointer transition" />
            <Settings size={20} className="text-gray-600 hover:text-black cursor-pointer transition" />

            <Link
                  href="/student/profile"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition
                    ${
                      pathname === "/student/profile"
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-gray-700 hover:bg-gray-100"
                    }
                    ${collapsed ? "justify-center" : ""}
                  `}
                >
                  {!collapsed && <User size={18} />}
            </Link>


          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="flex-1 p-10">
          {children}
        </div>

      </div>
    </div>
  );
}
