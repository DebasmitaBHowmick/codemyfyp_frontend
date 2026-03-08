import { useNavigate, Link } from "react-router-dom";
import { User, LogOut } from "lucide-react";


const Header = () => {

const navigate = useNavigate();

const handleLogout = ()=> {
  localStorage.removeItem("token");
  navigate('/login');

}
  return (
     <nav className="bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to='/dashboard'>
        <h1 className="text-lg font-bold text-blue-600 cursor-pointer">
          ShaadiBio
        </h1>
      </Link>

        {/* Right side */}
        <div className="flex items-center gap-4">

        <Link to="/profile">
          <User size ="28" className="cursor-pointer text-gray-600 hover:text-red-500"/>
        </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500 hover:text-red-600" >
            <LogOut size={18}/>
            Logout
          </button>

        </div>

      </div>

    </nav>
  )
}

export default Header
