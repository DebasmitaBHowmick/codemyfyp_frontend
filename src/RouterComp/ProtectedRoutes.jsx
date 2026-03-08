import { Navigate } from "react-router-dom";


const ProtectedRoutes = ({children}) => {
  
  const token = localStorage.getItem("token");

  //if token doesn't exist, redirect to log
  if(!token) {
    return <Navigate to='/login'/>
  } ;

  //otherwise 
    return children
}

export default ProtectedRoutes
