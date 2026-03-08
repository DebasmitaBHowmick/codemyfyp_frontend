
import './App.css'
import Header from './Layout/Header'
import RouterPage from './RouterComp/RouterPage'
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

function App() {
 

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative">

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>
      </div>

    <Header/>

    <main className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl">
         <RouterPage/>
      </div>
   
    </main>
   <ToastContainer position="top-right" autoClose={3000}/>
    </div>
  )
}

export default App
