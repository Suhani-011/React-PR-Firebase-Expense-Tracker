import { useState } from "react"
import { getAuth, sendPasswordResetEmail } from "firebase/auth"
import { toast } from "react-toastify"
import { app } from "../../config/Firebase/Firebase"
import { Link } from "react-router-dom"

const ForgotPassword = () => {

  const [email, setEmail] = useState("")
  const auth = getAuth(app)

  const handleReset = async (e) => {
    e.preventDefault()

    if (!email) {
      return toast.error("Please enter your email")
    }

    try {

      await sendPasswordResetEmail(auth, email, {
        url: "http://localhost:5173/login",
        handleCodeInApp: false
      })

      toast.success("Password reset link sent 📩")

    } catch (error) {

      if (error.message.includes("auth/user-not-found")) {
        toast.error("User not found ❌")
      } else {
        toast.error(error.message)
      }

    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-blue-100">

      <div className="w-[380px] p-8 rounded-2xl shadow-xl bg-white border">

        <h2 className="text-2xl font-bold text-center text-indigo-600">
          Reset Password
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Enter your email to reset password
        </p>

        <form onSubmit={handleReset} className="space-y-4">

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-indigo-400 outline-none"
          />

          <button className="w-full py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition">
            Send Reset Link
          </button>

        </form>

        <p className="text-center mt-4 text-sm">
          <Link to="/login" className="text-blue-600 hover:underline">
            Back to Login
          </Link>
        </p>

      </div>

    </div>
  )
}

export default ForgotPassword