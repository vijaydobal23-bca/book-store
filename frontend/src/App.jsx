import './App.css'
import Home from './home/home'

import { Navigate, Route , Routes } from 'react-router-dom'
import Courses from './courses/courses'
import Signup from './components/signup'
import { useAuth } from './context/authProvider'
import PdfViewer from './components/pdfViewer'
import AdminUpload from './components/adminUpload'


function App() {
  const [authUser] = useAuth();
  console.log("The auth user is ",authUser);
  return (
    
  <>
  <div>
    <Routes>
    <Route path ='/' element = {<Home></Home>}></Route>
    <Route path ='/course' element = {authUser?<Courses/> :<Navigate to ='/signup'></Navigate>}></Route>
    <Route path ='/book/:id' element = {<PdfViewer/>}></Route>
    <Route path ='/admin/upload' element = {authUser?.role === "admin" ? <AdminUpload/> : <Navigate to='/'></Navigate>}></Route>
    <Route path ='/signup' element = {<Signup/>}></Route>
  </Routes>
  </div>
  </>

    
  )
}

export default App
