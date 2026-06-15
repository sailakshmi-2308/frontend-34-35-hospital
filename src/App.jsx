import React from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Navbar from './Navbar'
import AddDoctor from './AddDoctor'
import DoctorDetails from './DoctorDetails'
import EditDoctor from './EditDoctor'
import LoginPage from './LoginPage'
import ProtectedRoute from './ProtectedRoute'
export default function App() {

  // let isLogin=false
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/about" element={<About/>}/>

        {/* <Route path="/add-doctor" element={
          isLogin ? <AddDoctor/> : <h1>Please Login first</h1>
        }/> */}

         <Route path="/add-doctor" element={
          <ProtectedRoute>
                <AddDoctor/> 
          </ProtectedRoute>
        }/>

        <Route path="/doctor/:id" element={<DoctorDetails/>}/>
        <Route path="/edit/:id" element={
          <ProtectedRoute>
              <EditDoctor/>
           </ProtectedRoute>
          
          }/>
        <Route path="/login" element={<LoginPage/>}/>

      </Routes>
      </BrowserRouter>
    </div>
  )
}
