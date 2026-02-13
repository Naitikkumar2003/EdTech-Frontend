"use client"

import Image from "next/image";
import { useState } from "react";
import { User, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import VerifyOtp from "./component/verifyotp";





export default function Home() {
  const [role,setrole]=useState<"STUDENT"|"ADMIN">("STUDENT");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const router = useRouter();
  const [loginError, setLoginError] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");
  const [screen, setScreen] = useState<"login" | "forgot" | "verify" | "reset">("login");



        const handleForgotPassword = async () => {
          if (!forgotEmail) {
            setForgotMessage("Please enter your email");
            return;
          }

          try {
            const response = await fetch(
              "http://localhost:8080/auth/forgot-password",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: forgotEmail }),
              }
            );

            if (!response.ok) {
              throw new Error("Failed");
            }

            // store email for OTP verification
            localStorage.setItem("resetEmail", forgotEmail);

            setScreen("verify");   // 👈 GO TO VERIFY SCREEN

          } catch (error) {
            setForgotMessage("Something went wrong");
          }
        };






     const handleLogin = async () => {
      
          let valid = true;

          if (!email) {
            setEmailError("Please enter your email");
            valid = false;
          } else {
            setEmailError("");
          }

          if (!password) {
            setPasswordError("Please enter your password");
            valid = false;
          } else {
            setPasswordError("");
          }


          if (!valid) return;

          try {
            const response = await fetch("http://localhost:8080/auth/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email,
                password,
              }),
            });

            const data = await response.json();
            console.log("Backend response:", data);

            if (!response.ok) {
                  throw new Error(data.message || "Login failed");
            }

          // Save token
          localStorage.setItem("token", data.token);

          // Decode JWT payload
          const payload = JSON.parse(atob(data.token.split(".")[1]));
          console.log("Decoded JWT:", payload);

          // Extract role from token
          const userRole = payload.role || payload.authorities || "";

          // Store role
          localStorage.setItem("role", userRole);
          if (!userRole.includes(role)) {
              setLoginError(`You are not registered as ${role}`);
              return;
          }

          // Redirect based on role
          if (userRole.includes("ADMIN")) {
            router.push("/admin");
          } else {
            router.push("/student");
          }
    
          } catch (error: any) {
              setLoginError("Wrong email or password entered");
          }
        };








  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-2 md:grid-cols-2">


        {/* LEFT SIDE */}
        <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 text-white p-12 flex flex-col justify-between">
          <div>
            <h1 className="text-xl font-semibold mb-10">
              🎓 CBSE AI EdTech
            </h1>
                  
            <h1 className="text-4xl font-bold leading-tight mb-6">
                  Your AI-Powered <br />
                  Journey Starts Here.
            </h1>

            <p className="text-blue-100 max-w-md">
                    Access personalized CBSE curriculum, interactive quizzes,
                    and AI-driven study materials tailored for Classes 1-12.
            </p>
          </div>
          <div className="flex gap-4 mt-80">
              <span className="bg-white/15 background-blur-sm px-4 py-2 rounded-full text-sm">
                    Secure SSL
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
                     AI Protected
              </span>
          </div>

        </div>


          {/* Right Side */}
        <div className="p-12 flex flex-col justify-center">

            {/* Role Toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-8 w-fit mx-auto">
              <button
                      onClick={() => setrole("STUDENT")}
                      className={`px-6 py-2 rounded-lg flex items-center gap-2 ${
                        role === "STUDENT"
                          ? "bg-white shadow text-blue-600"
                          : "text-gray-500"
                      }`}
                    >
                    <User size={18} />
                    Student
              </button>


              <button
                  onClick={() => setrole("ADMIN")}
                  className={`px-6 py-2 rounded-lg flex items-center gap-2 ${
                    role === "ADMIN"
                      ? "bg-white shadow text-blue-600"
                      : "text-gray-500"
                  }`}
                >
                  <Shield size={18} />
                  Admin
              </button>

            </div>

                {/* Heading and Para*/}
            <h2 className="text-3xl text-black font-bold mb-2">
              Welcome Back!
            </h2>

            <p className="text-gray-400 mb-8">
              Sign in to your account to continue.
            </p>



            {/* Email */}
          <div className="mt-4">
            <label className="block mb-2 text-sm text-gray-800 font-semibold">
              Email Address
            </label>

            <input
                type="email"
                placeholder="name@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 
                          text-gray-700 placeholder-gray-400
                          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {emailError && (
              <p className="text-red-500 text-sm mt-1">
                {emailError}
              </p>
            )}



          </div>


          {/* Password */}
          <div className="mt-6">
            <div className="flex justify-between mb-2 text-sm text-gray-800 font-semibold">
              <span>Password</span>
              <span
                    onClick={() => setScreen("forgot")}
                    className="text-blue-600 cursor-pointer hover:underline"
                  >
                    Forgot?
              </span>

            </div>

            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 
                        text-gray-700 placeholder-gray-400
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {passwordError && (
              <p className="text-red-500 text-sm mt-1">
                {passwordError}
              </p>
            )}



          </div>


          {/* Login Button */}
          {loginError && (
              <div className="bg-red-100 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm font-medium">
                {loginError}
              </div>
          )}

          <button
            type="button"
            onClick={handleLogin}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            Login →
          </button>

          <p className="text-gray-500 text-sm text-center mt-6">
              Don't have credentials? Contact your school administrator.
          </p>



          {/* end*/}

         </div>

          {screen === "forgot" && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">

                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Reset Password
                </h2>

                <p className="text-gray-500 text-sm mb-6">
                  Enter your registered email address.
                </p>

                <input
                  type="email"
                  placeholder="name@email.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 
                            text-gray-900 placeholder-gray-400
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {forgotMessage && (
                  <p className="mt-3 text-sm text-red-500">
                    {forgotMessage}
                  </p>
                )}

                <div className="flex justify-end gap-4 mt-6">
                  <button
                    onClick={() => setScreen("login")}
                    className="px-4 py-2 border rounded-lg"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleForgotPassword}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Send OTP
                  </button>
                </div>
              </div>
            </div>
          )}
          {screen === "verify" && (
            <VerifyOtp
              onBack={() => setScreen("forgot")}
              onVerified={() => setScreen("reset")}
            />
          )}



      </div>
    </div>
  );
}
