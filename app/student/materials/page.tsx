"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink } from "lucide-react";

interface Subject {
  id: number;
  name: string;
}

interface Material {
  id: number;
  filename: string;
  filePath: string;
  size: number;
  uploadedAt: string;
  subject: Subject;
}

export default function StudentMaterialsPage() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDownload = async (id: number, filename: string) => {
        try {
          const token = localStorage.getItem("token");

          const response = await fetch(
            `http://localhost:8080/student/download/${id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (!response.ok) {
            throw new Error("Download failed");
          }

          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();

        } catch (error) {
          console.error("Download error:", error);
        }
      };


  // ================= FETCH MATERIALS =================
  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:8080/student/materials",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        setMaterials(data);

        // Extract unique subjects
        const uniqueSubjects = Array.from(
          new Map(
            data    
              .filter((m: Material) => m.subject) // prevent crash
              .map((m: Material) => [m.subject.id, m.subject])
          ).values()
        );

        setSubjects(uniqueSubjects);
      } catch (error) {
        console.log("Failed to fetch materials");
      }
    };
    

    fetchMaterials();
  }, []);

  // ================= FILTER LOGIC =================
  const filteredMaterials = materials
    .filter((m) =>
      selectedSubject ? m.subject.id === selectedSubject : true
    )
    .filter((m) =>
      m.filename.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="p-0 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="px-12 pt-10 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Syllabus & Materials
          </h1>
          <p className="text-gray-500">
            Access your curriculum and study guides.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search materials..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-5 py-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
        />

      </div>

      {/* MAIN GRID */}
      <div className="px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 ">

            {/* LEFT SIDE — SUBJECT FILTER */}
            <div className="bg-white rounded-2xl shadow-md p-6 h-fit">
              <h3 className="text-gray-500 font-semibold mb-6">
                FILTER SUBJECTS
              </h3>

              <div className="space-y-4">

                {/* All Subjects */}
                <div
                  onClick={() => setSelectedSubject(null)}
                  className={`px-4 py-3 rounded-xl text-black cursor-pointer transition ${
                    selectedSubject === null
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}

                >
                  All Subjects
                </div>

                {/* Subject List */}
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject.id)}
                    className={`px-4 py-2 rounded-lg cursor-pointer transition ${
                      selectedSubject === subject.id
                        ? "bg-blue-100 text-blue-600 font-semibold"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}

                  >
                    {subject.name}
                  </div>
                ))}

              </div>
            </div>

              {/* RIGHT SIDE — MATERIAL CARDS */}
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                {filteredMaterials.length === 0 ? (
                  <div className="col-span-2 flex flex-col items-center justify-center py-24 text-center">
                    <div className="text-5xl mb-4">📚</div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      No Materials Yet
                    </h3>
                    <p className="text-gray-500 mt-2 max-w-md">
                      Study materials for your class will appear here once your teacher uploads them.
                    </p>
                  </div>

                ) : (
                  filteredMaterials.map((material) => (
                    <div
                      key={material.id}
                      className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 group"
                    >
                      {/* File Badge */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-blue-600">
                          {material.filename.split(".").pop()?.toUpperCase()} • {(material.size / 1024).toFixed(1)} KB
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition">
                        {material.filename}
                      </h3>

                      {/* Subject */}
                      <p className="text-sm text-blue-500 font-medium mb-6">
                        {material.subject?.name || "—"}
                      </p>

                      {/* Footer */}
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>
                          {material.uploadedAt
                            ? new Date(material.uploadedAt).toLocaleDateString()
                            : "—"}
                        </span>

                        <div className="flex gap-4">
                          <button
                            onClick={() => handleDownload(material.id, material.filename)}
                            className="hover:text-blue-600"
                          >
                            <ExternalLink size={18} />
                          </button>

                          <button
                            onClick={() => handleDownload(material.id, material.filename)}
                            className="hover:text-blue-600"
                          >
                            <Download size={18} />
                          </button>

                        </div>
                      </div>
                    </div>

                  ))
                )}

              </div>
        </div>
        </div>
    </div>
  );
}
