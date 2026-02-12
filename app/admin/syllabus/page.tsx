"use client";

import { useState } from "react";
import { Plus, Upload, Trash2 } from "lucide-react";
import AddSubjectForm from "../components/AddSubjectForm";
import AddMaterialForm from "../components/AddMaterialForm";

interface Subject {
  id: number;
  name: string;
}

interface Material {
  id: number;
  filename: string;
  size: number;
  subject: {
    id: number;
    name: string;
  };
}


export default function SyllabusPage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<number | null>(null);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const handleDeleteMaterial = async (materialId: number) => {
        try {
          const token = localStorage.getItem("token");

          const response = await fetch(
            `http://localhost:8080/admin/deletematerial/${materialId}`,
            {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (!response.ok) throw new Error("Failed to delete material");

          // Remove deleted material from state
          setMaterials((prev) =>
            prev.filter((material) => material.id !== materialId)
          );

        } catch (error) {
          console.error("Delete error:", error);
        }
      };


  // ================= FETCH SUBJECTS =================
  const fetchSubjects = async (classId: number) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8080/admin/getsubjects?classId=${classId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch subjects");

      const data = await response.json();
      setSubjects(data);
    } catch (error) {
      console.log("Failed to fetch subjects");
    }
  };

  // ================= FETCH MATERIALS =================
  const fetchMaterials = async (classId: number) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8080/admin/materials/class/${classId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch materials");

      const data = await response.json();
      setMaterials(data);
    } catch (error) {
      console.log("Failed to fetch materials");
    }
  };

  // ================= HANDLE CLASS =================
  const handleClassSelect = async (className: string) => {
    const classId = Number(className.split(" ")[1]);

    setSelectedClass(className);
    setSelectedClassId(classId);
    setSelectedSubject(null);
    setMaterials([]);

    await fetchSubjects(classId);
    await fetchMaterials(classId);
      
  };

      // ================= HANDLE SUBJECT =================
      const handleSubjectSelect = async (subjectId: number) => {
      setSelectedSubject(subjectId);

      if (!selectedClassId) return;

      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:8080/admin/materials/class/${selectedClassId}/subject/${subjectId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch materials");

        const data = await response.json();
        setMaterials(data);

      } catch (error) {
        console.error("Material fetch error:", error);
      }
    };



  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-black">
            Syllabus Management
          </h1>
          <p className="text-black">
            Manage curriculum subjects and study materials.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowAddSubject(true)}
            className="flex items-center gap-2 px-5 py-2 rounded-xl border border-gray-300 text-black font-medium hover:bg-gray-100 transition"
          >
            <Plus size={18} />
            Add Subject
          </button>

          <button
            onClick={() => setShowUpload(true)}
            disabled={!selectedSubject}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            <Upload size={18} />
            Upload Material
          </button>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          {/* CLASS SELECT */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-black font-semibold mb-4">
              Select Class
            </h3>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {Array.from({ length: 12 }, (_, i) => {
                const cls = `Class ${i + 1}`;

                return (
                  <div
                    key={cls}
                    onClick={() => handleClassSelect(cls)}
                    className={`px-4 py-3 rounded-xl border cursor-pointer transition ${
                      selectedClass === cls
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-200 hover:bg-gray-100 text-black"
                    }`}
                  >
                    {cls}
                  </div>
                );
              })}
            </div>
          </div>

          {/* SUBJECT LIST */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-black font-semibold mb-4">
              {selectedClass
                ? `${selectedClass} Subjects`
                : "Subjects"}
            </h3>

            <div className="space-y-3">
              {subjects.length === 0 && (
                <p className="text-gray-500 text-sm">
                  Select a class to view subjects.
                </p>
              )}

              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  onClick={() => handleSubjectSelect(subject.id)}
                  className={`px-4 py-2 rounded-lg cursor-pointer transition ${
                    selectedSubject === subject.id
                      ? "bg-blue-100 text-blue-600 font-semibold"
                      : "hover:bg-gray-100 text-black"
                  }`}
                >
                  {subject.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-black mb-6">
            {selectedClass
              ? `${selectedClass} Study Materials`
              : "Study Materials"}
          </h3>

          {/* HEADER */}
          <div className="grid grid-cols-[1fr_2fr_100px_140px_100px] px-4 py-3 bg-gray-50 rounded-lg font-semibold text-black">
            <div>Subject</div>
            <div>File Name</div>
            <div>Size</div>
            <div>Uploaded</div>
            <div className="text-center">Actions</div>
          </div>

          {materials.length === 0 ? (
              <div className="px-4 py-6 text-gray-500 text-sm">
                No materials found for this class.
              </div>
            ) : (
              materials.map((material) => (
                <div
                  key={material.id}
                  className="grid grid-cols-[1fr_2fr_100px_140px_100px] px-4 py-4 border-t text-black"
                >
                  <div>{material.subject?.name}</div>

                  <div className="text-blue-600 font-medium">
                    {material.filename}
                  </div>

                  <div>{(material.size / 1024).toFixed(1)} KB</div>

                  <div>Not Available</div>

                  <div className="flex justify-center">
                    <Trash2
                        size={18}
                        className="text-red-500 cursor-pointer"
                        onClick={() => handleDeleteMaterial(material.id)}
                    />

                  </div>
                </div>
              ))
            )}



        </div>
      </div>

      {/* MODALS */}
      {showAddSubject && (
        <AddSubjectForm
          selectedClass={selectedClass}
          onSuccess={() => {
            setShowAddSubject(false);
            if (selectedClassId) fetchSubjects(selectedClassId);
          }}
          onCancel={() => setShowAddSubject(false)}
        />
      )}

      {showUpload && selectedSubject && selectedClassId && (
        <AddMaterialForm
          classId={selectedClassId}
          subjectId={selectedSubject}
          onSuccess={() => {
            setShowUpload(false);
            fetchMaterials(selectedClassId);
          }}
          onCancel={() => setShowUpload(false)}
        />
      )}
    </div>
  );
}
