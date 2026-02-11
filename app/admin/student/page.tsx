import { UserPlus,Send } from "lucide-react";


export default function StudentOnboardingPage() {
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
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
  
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <UserPlus size={20} />
                </div>

                <h2 className="text-xl font-semibold text-black">
                    Add New Student
                </h2>

           </div>
           <form className="space-y-5">

                {/* Full Name */}
                <div>
                    <label className="block text-black font-medium mb-2">
                    Full Name
                    </label>
                    <input
                    type="text"
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                text-black placeholder-gray-500
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-black font-medium mb-2">
                    Email Address
                    </label>
                    <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                text-black placeholder-gray-500
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Password */}
                <div>
                    <label className="block text-black font-medium mb-2">
                    Password
                    </label>
                    <input
                    type="password"
                    placeholder="Enter password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                text-black placeholder-gray-500
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Class Dropdown */}
                <div>
                    <label className="block text-black font-medium mb-2">
                    Class
                    </label>
                    <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                    <option value="">Select class</option>
                    <option value="1">Class 1</option>
                    <option value="2">Class 2</option>
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                    <option value="6">Class 6</option>
                    <option value="7">Class 7</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                    </select>
                </div>

                {/* School Name */}
                <div>
                    <label className="block text-black font-medium mb-2">
                    School Name
                    </label>
                    <input
                    type="text"
                    placeholder="Enter school name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                                text-black placeholder-gray-500
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Submit Button */}
               <button
                    type="button"
                    className="w-full bg-blue-600 text-white py-3 rounded-xl 
                                font-semibold hover:bg-blue-700 transition 
                                flex items-center justify-center gap-2"
                    >
                    <Send size={18} />
                    Create & Send Credentials
                </button>

            </form>


        </div>

        <div>

            {/* Section Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-black">
                Onboarded Students
                </h2>

                <span className="text-black font-medium">
                2 Students
                </span>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">

                {/* Table Header */}
                <div className="grid grid-cols-[2fr_1fr_1fr_80px] bg-gray-50 px-6 py-4 font-semibold text-black">
                <div>Student</div>
                <div>Class</div>
                <div>School</div>
                <div className="text-center">Action</div>
                </div>

                {/* Row 1 */}
                <div className="grid grid-cols-[2fr_1fr_1fr_80px] px-6 py-4 border-t items-center">

                {/* Student Info */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                    A
                    </div>
                    <div>
                    <p className="text-black font-medium">Aryan Kumar</p>
                    <p className="text-black text-sm">aryan@email.com</p>
                    </div>
                </div>

                {/* Class */}
                <div className="text-black font-medium">
                    Class 10
                </div>

                {/* School */}
                <div className="text-black font-medium">
                    Delhi Public School
                </div>

                {/* Action */}
                <div className="flex justify-center">
                    <button className="text-red-600 font-medium hover:underline">
                    Remove
                    </button>
                </div>

                </div>

            </div>

        </div>


      </div>

    </div>
  );
}
