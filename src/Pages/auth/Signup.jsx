import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { signup } from '../../features/auth/authSlice'
import { toast } from 'react-toastify'

const Signup = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [input,setInput] = useState({
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e) => {
  setInput({
    ...input,
    [e.target.name]: e.target.value.trim()
  });
};

  const handleSignup = (e) => {
  e.preventDefault();

  if (!input.email || !input.password) {
    return toast.error("Please fill all fields");
  }

  dispatch(
    signup({
      email: input.email,
      password: input.password,
    })
  )
    .unwrap()
    .then(() => {
      toast.success("Signup successful! Please login ✅");
      navigate("/login");
    })
    .catch((error) => {
      toast.error(error);
    });
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-100 to-blue-100">

      <div className="w-[380px] p-8 rounded-2xl shadow-xl bg-white border">

        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Create Account
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Start your journey
        </p>

        <form onSubmit={handleSignup} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-green-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-green-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-green-400"
          />

          <button className="w-full py-2 rounded-lg text-white bg-green-600 hover:bg-green-700 transition">
            Signup
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?
          <Link to="/login" className="text-blue-600 ml-1">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Signup