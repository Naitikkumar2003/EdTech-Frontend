"use client";

import { useState } from "react";

interface Props {
  onBack: () => void;
  onVerified: () => void;
}

export default function VerifyOtp({ onBack, onVerified }: Props) {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [newPassword, setNewPassword] = useState("");


  const handleVerify = async () => {
    const email = localStorage.getItem("resetEmail");

    if (!otp) {
      setMessage("Enter OTP");
      return;
    }

    try {
        const response = await fetch("http://localhost:8080/auth/reset-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    otp,
                    newPassword,
                }),
        });


      if (!response.ok) {
        throw new Error("Invalid OTP");
      }
      onVerified();

    } catch (error) {
      setMessage("Invalid or expired OTP");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center">

        


        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Verify OTP
        </h2>

        <p className="text-gray-500 mb-6">
          Enter the new Password
        </p>
        <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full text-center text-xl tracking-widest border border-gray-300 rounded-xl px-4 py-3 
                     text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <p className="text-gray-500 mb-6">

          Enter the 6-digit code sent to your email
        </p>

        <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                value={otp}
                onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setOtp(value);
                }}
                placeholder="000000"
                className="w-full text-center text-2xl tracking-[0.5em] border-2 border-gray-300 rounded-xl px-4 py-3 
                            text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 
                            focus:border-blue-500 transition-all"
            />

        {message && (
          <p className="text-red-500 text-sm mt-3">
            {message}
          </p>
        )}

        <button
          onClick={handleVerify}
          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Verify OTP
        </button>

        <button
          onClick={onBack}
          className="mt-4 text-sm text-gray-500 hover:underline"
        >
          Back
        </button>
      </div>
    </div>
  );
}
