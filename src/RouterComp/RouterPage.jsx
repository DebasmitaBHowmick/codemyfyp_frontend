import { Routes, Route } from "react-router-dom"
import Register from "../pages/Register"
import Login from "../pages/Login"
import Dashboard from "../pages/Dashboard"
import PageNotFound from './../pages/PageNotFound';
import ProfilePage from "../pages/ProfilePage";
import ProtectedRoutes from "./ProtectedRoutes";


const RouterPage = () => {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>

        <Route path="/profile" element={<ProtectedRoutes><ProfilePage/></ProtectedRoutes>}/>
        <Route path="/dashboard" element={<ProtectedRoutes><Dashboard/></ProtectedRoutes>}/>
        
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </main>
  )
}

export default RouterPage
