"use client";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import AddAdminForm from "./components/AddAdminForm";


interface Admin {
  id: number;
  email: string;
  role: string;
  created_at: string;
}


export default function AdminPage() {
          const [admins, setAdmins] = useState<Admin[]>([]);
          const [showForm, setShowForm] = useState(false);

          const handleDeleteAdmin = async (id: number) => {
          const confirmDelete = confirm("Are you sure you want to delete this admin?");
          if (!confirmDelete) return;

          try {
            const token = localStorage.getItem("token");

            const response = await fetch(`http://localhost:8080/admin/admin/delete/${id}`, {
              method: "DELETE",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            });

            if (!response.ok) {
              throw new Error("Failed to delete admin");
            }

            // refresh list
            fetchAdmins();

          } catch (error) {
            console.log("Delete error:", error);
          }
        };



          
         const fetchAdmins = async () => {
            try {
              const token = localStorage.getItem("token");

              const response = await fetch("http://localhost:8080/admin/get-admin", {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              });

              const data = await response.json();
              console.log("Admins data:", data);

              setAdmins(data);
            } catch (error) {
              console.log("Fetch error:", error);
            }
        };
        useEffect(() => {
            fetchAdmins();
        }, []); 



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

          <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    + Add New Admin
          </button>

      </div>
            {showForm && (
                <AddAdminForm
                  onSuccess={() => {
                    setShowForm(false);
                    fetchAdmins();
                  }}
                  onCancel={() => setShowForm(false)}
                />
            )}


      {/* Table Card */}
        {admins.map((admin) => (
          <div
            key={admin.id}
            className="grid grid-cols-[2fr_1fr_1fr_80px] px-6 py-4 border-t items-center"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                {admin.email[0].toUpperCase()}
              </div>
              <span className="text-black font-medium">
                {admin.email}
              </span>
            </div>

            <div>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                {admin.role}
              </span>
            </div>

            <div className="text-black">
              {new Date(admin.created_at).toLocaleDateString()}

            </div>

            <div className="flex justify-center">
              <Trash2
                size={18}
                onClick={() => handleDeleteAdmin(admin.id)}

                className="cursor-pointer text-gray-600 hover:text-red-600 transition"
              />
            </div>

          </div>
        ))}


    </div>
  );
}
