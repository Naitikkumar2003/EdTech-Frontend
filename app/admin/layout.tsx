"use client"

import { useState } from "react";
import { LogOut, Menu,Users, BookOpen, ClipboardList,Bell, Settings  } from "lucide-react";

export default function AdminLayout({children,}:{children: React.ReactNode;}) {

    const [collapsed, setCollapsed] = useState(false);



  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <div className={`${collapsed ? "w-20" : "w-72"} bg-white shadow-md p-6 flex flex-col transition-all duration-300`}>
        <div className="flex items-center justify-between mb-8 ">

            {!collapsed && (
                <h1 className="text-xl text-black font-bold">
                CBSE Admin
                </h1>
            )}
            

            <Menu
                size={20}
                className="cursor-pointer text-black"
                onClick={() => setCollapsed(!collapsed)}
            />

        </div>

        <ul className={`space-y-6 ${collapsed ? "items-center" : ""}`}>


            <li
                className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-lg
                ${collapsed ? "justify-center" : ""}
                bg-blue-100 text-blue-600 font-semibold`}
                >
                <Users size={20} />
                {!collapsed && "Admin Management"}
            </li>

            <li
            className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-lg
            ${collapsed ? "justify-center" : ""}
            text-gray-600 hover:bg-gray-100 hover:text-blue-600 transition font-semibold`}
            >
            <Users size={20} />
            {!collapsed && "Student Onboarding"}
            </li>
            <li
                className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-lg
                ${collapsed ? "justify-center" : ""}
                text-gray-600 hover:bg-gray-100 hover:text-blue-600 transition font-semibold`}
                >
                <Users size={20} />
                {!collapsed && "Syllabus Management"}
            </li>
            <li
            className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-lg
            ${collapsed ? "justify-center" : ""}
            text-gray-600 hover:bg-gray-100 hover:text-blue-600 transition font-semibold`}
            >
            <Users size={20} />
            {!collapsed && "Quiz Management"}
            </li>
         </ul>


        <div className="mt-auto flex items-center gap-2 text-red-500 font-medium cursor-pointer hover:text-red-600 transition font-semibold">
            <LogOut size={20} />
            {!collapsed && "Logout"}
        </div>



      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <div className="h-16 bg-white shadow-sm flex items-center justify-between px-8">
    
            <input
                type="text"
                placeholder="Quick search..."
                className="w-72 px-4 py-2 rounded-lg 
                            bg-white border border-gray-300 
                            text-gray-900 placeholder-gray-500
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
            />




                <div className="flex items-center gap-6">

                {/* Notification */}
                <div className="relative cursor-pointer">
                    <Bell size={20} className="text-gray-700 hover:text-blue-600 transition" />
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    3
                    </span>
                </div>

                {/* Settings */}
                <Settings size={20} className="cursor-pointer text-gray-700 hover:text-blue-600 transition" />

                {/* Profile */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                    A
                    </div>
                    <span className="font-medium text-gray-800">
                    Aryan Sharma
                    </span>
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
