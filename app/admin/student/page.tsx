"use client"
import { UserPlus,Send,Trash2 } from "lucide-react";
import { useState,useEffect } from "react";
import AddStudentForm from "../components/AddStudentForm";


interface Student {
  id: number;
  fullname: string;        
  email: string;
  className: string;
  schoolName: string;
  localDateTime: string;  
}




export default function StudentOnboardingPage() {

         const [students, setStudents] = useState<Student[]>([]);
         const [searchName, setSearchName] = useState("");

         const handleSearchStudent = async () => {
            if (!searchName.trim()) {
                    fetchStudents(); // reload all students
                    return;
            }


            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                `http://localhost:8080/admin/student/search?name=${searchName}`,
                {
                    headers: {
                    Authorization: `Bearer ${token}`,
                    },
                }
                );

                if (!response.ok) throw new Error("Search failed");

                const data = await response.json();
                setStudents(data);

            } catch (error) {
                console.error("Search error:", error);
            }
        };



        const fetchStudents = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch("http://localhost:8080/admin/students", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            });

            const data = await response.json();
            console.log("Students:", data);

            setStudents(data);
        } catch (error) {
            console.log("Failed to fetch students");
        }
        };

        useEffect(() => {
        fetchStudents();
        }, []);


        const handleDeleteStudent = async (id: number) => {
        const confirmDelete = confirm("Are you sure you want to delete this student?");
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
            `http://localhost:8080/admin/student/${id}`,
            {
                method: "DELETE",
                headers: {
                Authorization: `Bearer ${token}`,
                },
            }
            );

            if (!response.ok) {
            throw new Error("Failed to delete student");
            }

            // Refresh list
            fetchStudents();

        } catch (error) {
            console.log("Delete error:", error);
        }
        };





  return (
    <div>

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black">
          Student Onboarding
        </h1>
        <p className="text-black">
          Create student accounts and manage access credentials.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8">

        {/* LEFT - Form Card */}
        <AddStudentForm
            onSuccess={() => {
                fetchStudents();
            }}
        />


        <div>

            {/* Section Header */}
            {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-black">
            Onboarded Students
        </h2>

        <div className="flex items-center gap-2">
            <input
            type="text"
            placeholder="Search student by name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === "Enter") handleSearchStudent();
            }}
            className="px-3 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
            onClick={handleSearchStudent}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
            Search
            </button>
        </div>
        </div>

            {/* SEARCH RESULTS — OUTSIDE FLEX */}
            

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">

                {/* Table Header */}
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_80px] bg-gray-50 px-6 py-4 font-semibold text-black">
                <div>Student</div>
                <div>Class</div>
                <div>School</div>
                <div>Created</div>
                <div className="text-center">Action</div>
                </div>

                {/* Row 1 */}
                {students.map((student) => (
                    <div
                        key={student.id}
                        className="grid grid-cols-[2fr_1fr_1fr_1fr_80px] px-6 py-4 border-t items-center"
                    >
                        <div>
                        <p className="text-black font-medium">
                            {student.fullname}
                        </p>
                        <p className="text-gray-500 text-sm">
                            {student.email}
                        </p>
                        </div>

                        <div className="text-black">
                        {student.className}
                        </div>

                        <div className="text-black">
                        {student.schoolName}
                        </div>

                        <div className="text-black">
                        {new Date(student.localDateTime).toLocaleDateString()}
                        </div>

                        <div className="flex justify-center">
                            <Trash2
                                size={18}
                                onClick={() => handleDeleteStudent(student.id)}
                                className="cursor-pointer text-gray-600 hover:text-red-600 transition"
                            />
                        </div>

                    </div>
                ))}



            </div>

        </div>
        


      </div>
      

    </div>
    
  );
}
