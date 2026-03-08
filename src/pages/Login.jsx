

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Loader2, EyeOff, Eye } from "lucide-react";
import { loginUser } from "../services/api";
import { toast } from "react-toastify";
import useTitle from "../hooks/useTitle";

function Login() {

useTitle('Login');

  const navigate = useNavigate();

  // form state
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false)

  // handle input change
  function handleChange(e) {
    setForm({ ...form,[e.target.name]: e.target.value });
  }


  // handle login submit
  async function handleSubmit(e) {

    e.preventDefault();

    if (!form.email || !form.password) {
      toast.warn("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const res = await loginUser(form);

      // save token
      localStorage.setItem("token", res.token);

      navigate("/dashboard");

    } catch (error) {

      const message = error.response?.data?.message || "Invalid email or password";
      toast.error(message);

    } finally {
      setLoading(false);
    }

  }


  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">

      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Welcome Back
        </h2>


        <form onSubmit={handleSubmit} className="space-y-5">


          {/* Email Field */}
          <div className="relative">

            <Mail
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-md pl-10 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>


          {/* Password Field */}
          <div className="relative">

            <Lock
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-md pl-10 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

          {/* hide & show UI */}
            <button type="button" className="absolute right-3 top-3 text-gray-400" 
            onClick={()=> setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size="18"/> : <Eye size="18"/>}
            </button>
          </div>


          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white p-2 rounded-md transition 
              ${loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin mx-auto" />
            ) : (
              "Login"
            )}
          </button>

        </form>


        {/* Footer */}
        <p className="text-center text-sm mt-5 text-gray-600">
          Don’t have an account?
          <Link
            to="/"
            className="text-blue-600 ml-1 hover:underline" >
            Register
          </Link>
        </p>

      </div>

    </div>

  );

}

export default Login;
