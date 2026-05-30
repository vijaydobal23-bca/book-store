import React from 'react'
import List from '../../public/list.json';

import Cards from './cards';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';

const Course = () => {
  
  const [book,setBook] = useState([]);
  useEffect(()=>{
    const getBook = async()=>{

      try {
        const res = await axios.get('http://localhost:3000/book');
        
        setBook(res.data);
      } catch (error) {
          console.log('Error');
      }
    }
    getBook();
  },[]);
  return (
    
   <>
   <div className='max-w-screen-2xl z-50 container mx-auto md:px-20 px-2'>

    <div className='mt-28 items-center justify-center text-center'>
    <h1 className='font-semibold text-4xl'>We're delight to have you <span className='text-pink-600'>Here</span></h1>
    <p className='mt-12'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis vel, iure non qui dignissimos rerum eius nesciunt cumque veniam. Ipsam eveniet et, qui obcaecati porro sequi similique illum culpa magni?</p>

    <Link to = '/'><button className='mt-6 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>Back</button></Link>
    </div>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2">

      {
        book.map((item)=>{
          return(<Cards item = {item} key={item._id}></Cards>)
        })
      }
    </div>
   </div>
   </>
  )
}

export default Course
