import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout, siginwithgoogle } from '../../features/auth/authSlice'

const Login = () => {

  const [input, setInput] = useState({
    email: "",
    password: ""
  })

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { isLoading, user } = useSelector((state) => state.auth)

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }

  useEffect(() => {
  if (user) {
    navigate("/app"); 
  }
}, [user, navigate]);


  const handleLogin = (e) => {
  e.preventDefault();

  if (!input.email || !input.password) {
    return toast.error("Please fill all fields");
  }

  dispatch(login(input))
    .unwrap()
    .then(() => {
      toast.success("Login successful! ✅");
    })
    .catch((error) => {
      if (
        error.includes("auth/wrong-password") ||
        error.includes("auth/user-not-found") ||
        error.includes("auth/invalid-credential")
      ) {
        toast.error("Incorrect email or password ❌");
      } else {
        toast.error(error);
      }
    });
};

  const handleGoogleLogin = async () => {
  try {
    await dispatch(siginwithgoogle()).unwrap();

    navigate("/app"); 

  } catch (err) {
    toast.error(err);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-100">

      <div className="w-[380px] p-8 rounded-2xl shadow-xl bg-white border">

        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Welcome Back
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Login to your account
        </p>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <p className="text-right text-sm">
            <Link to="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </p>

          <button className="w-full py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition">
            {isLoading ? "Loading..." : "Login"}
          </button>

        </form>

        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full border py-2 rounded-lg hover:bg-gray-100"
        >
          Continue with Google
        </button>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?
          <Link to="/signup" className="text-green-600 ml-1 font-medium">
            Signup
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login