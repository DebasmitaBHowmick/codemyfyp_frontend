/* eslint-disable no-unused-vars */

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"
import { User, Mail, Lock, Loader2, EyeOff, Eye } from "lucide-react";
import { registerUser } from "../services/api";
import useTitle from './../hooks/useTitle';
import { motion } from 'framer-motion';
import { toast } from "react-toastify";

const Register = () => {
useTitle('Register');

const navigate = useNavigate();

const [form, setForm] = useState({name: "", email: "", password: ""})
const [loading, setLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);

//handle change
const handleInputChange = (e)=> {
  const {name, value} = e.target
    setForm({...form, [name]: value})
}

//async form submistion
  async function handleSubmit(e) {

    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.success("All fields are required");
      return;
    }

    try {

      setLoading(true);

      await registerUser(form);

      toast.success("Registered successfully");

      navigate("/dashboard");

    }
    catch (error) {

      toast.error( error.message || "Registration failed");

    }
    finally {

      setLoading(false);

    }

  };


  return (
    <motion.div initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
     className="min-h-screen flex items-center justify-center p-4">

      <div className="w-full max-w-md shadow-lg rounded-lg p-6">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>


        <form onSubmit={handleSubmit} className="space-y-4">


          {/* Name */}
          <div className="relative">

            <User
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full border rounded-md pl-10 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.name}
              onChange={handleInputChange}/>

          </div>


          {/* Email */}
          <div className="relative">

            <Mail
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full border rounded-md pl-10 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.email}
              onChange={handleInputChange}
            />

          </div>


          {/* Password */}
          <div className="relative">

            <Lock
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full border rounded-md pl-10 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.password}
              onChange={handleInputChange}
            />

            <button type="button" onClick={()=> setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400">
              {showPassword ? <EyeOff size="18"/> : <Eye size ="18"/>}
            </button>
          </div>


          {/* Submit Button */}
          <button type="submit"
        disabled={loading} className={`w-full text-white p-2 rounded-md transition ${loading 
      ? "bg-blue-400 cursor-not-allowed" 
      : "bg-blue-500 hover:bg-blue-600"}`}>
            {loading ? <Loader2 size="18" className="animate spin mx-auto"/> : "Register"}
          </button>

        </form>


        {/* Footer */}
        <p className="text-center text-sm mt-4">
          Already have an account?
          <Link
            to="/login"
            className="text-blue-500 ml-1 hover:underline" >
            Login
          </Link>
        </p>

      </div>

    </motion.div>
  )
}

export default Register
