import React from "react";
import List from "../../public/list.json";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./cards";
import axios from "axios";
import { useState , useEffect } from "react";


const Freebook = () => {
    
  const [book,setBook] = useState([]);
  useEffect(()=>{
    const getBook = async()=>{

      try {
        const res = await axios.get('http://localhost:3000/book');
        console.log(res.data);
        setBook(res.data.filter((item)=> item.category ==='free'));
      } catch (error) {
          console.log('Error');
      }
    }
    getBook();
  },[]);

  var settings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 2,
  initialSlide: 0,
  responsive: [
    {
      // Large screens (≥ 1280px)
      breakpoint: 1280,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 2,
        infinite: true,
        dots: true,
      },
    },
    {
      // Tablets / Medium devices (≥ 1024px)
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        infinite: true,
        dots: true,
      },
    },
    {
      // Small tablets / Large phones (≥ 768px)
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
      },
    },
    {
      // Mobile phones (≥ 480px)
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-2">
        <h1 className="font-bold text-xl pb-2">Free Offered Course</h1>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum a,
          nostrum odio quam provident similique veritatis rem hic voluptatem
          fugiat quae officiis expedita, in dolores quisquam, consequuntur sunt
          tempora quos.
        </p>
      </div>

      <div>
       
        <div className="slider-container">
          <Slider {...settings}>
            {book.map((item)=>{
              return(<Cards item = {item} key = {item._id}></Cards>)
            })}
           
          </Slider>
        </div>
      </div>
    </>  
  );
};

export default Freebook;
