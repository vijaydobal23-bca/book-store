import React from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import Course from '../components/course'

function Courses() {
  return (
   <>
    <Navbar></Navbar>
    <div>
      <Course></Course>
    </div>
    <Footer></Footer>

   </>
  )
}

export default Courses
