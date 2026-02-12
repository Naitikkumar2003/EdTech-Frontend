"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";

interface Props {
  classId: number;
  subjectId: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AddMaterialForm({
  classId,
  subjectId,
  onSuccess,
  onCancel,
}: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        `http://localhost:8080/admin/upload?subjectId=${subjectId}&classId=${classId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            // ❌ DO NOT set Content-Type manually
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      onSuccess();

    } catch (error) {
      console.log("Upload error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white w-[450px] rounded-2xl shadow-lg p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-black">
            Upload Study Material
          </h2>
          <X
            size={20}
            className="cursor-pointer text-gray-600"
            onClick={onCancel}
          />
        </div>

        {/* File Input */}
        <div className="mb-6">
          <label className="block text-black font-medium mb-2">
            Select File
          </label>
          <input
            type="file"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-black"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <Upload size={18} />
          {loading ? "Uploading..." : "Upload Material"}
        </button>

      </div>
    </div>
  );
}
