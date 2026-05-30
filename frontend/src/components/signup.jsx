import React from "react";
import { Link } from "react-router-dom";
import Login from "./login";
import { useForm } from "react-hook-form";
import axios from 'axios';
import { useAuth } from "../context/authProvider";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [, setAuthUser] = useAuth();
  const navigate = useNavigate();


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async(data) => {
    console.log(data);

    //code for signup througth backend

    const userInfo = {fullname :data.fullname , email:data.email , password : data.password};
    console.log("usr info is" , userInfo);

    await axios.post('http://localhost:3000/user/signup' , userInfo).then((res)=>{
      console.log(res.data);
      if(res.data){alert("Signup sucessfull");
        setAuthUser(res.data.user);
        localStorage.setItem('users' , JSON.stringify(res.data.user));
        navigate('/course');
      }

      //alert when the user alerady exist
    }).catch((err)=>{ 
      console.log(err);
      alert("Error: " + (err.response?.data?.message || "Signup failed"));
    })
  };



// rendering the login again 
  const openLoginModal = (e) => {
    e.preventDefault(); // prevent form submit
    const modal = document.getElementById("my_modal_3");
    if (modal) modal.showModal();
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form className="relative p-6 bg-white shadow-md rounded-md flex flex-col items-center gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Link
          to="/"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </Link>

        <h3 className="font-bold text-lg text-center">Sign Up</h3>

        <input
          type="text"
          placeholder="Name"
          className="w-80 px-3 border rounded-md outline-none p-2"  {...register("fullname", { required: "name is required" })}
        />

        <input
          type="email"
          placeholder="Enter your Email"
          className="w-80 px-3 border rounded-md outline-none p-2"  {...register("email", { required: "Email is required" })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-80 px-3 border rounded-md outline-none p-2"  {...register("password", { required: "Password is required" })}
        />

        <button
          type="submit"
          className="w-full bg-pink-600 text-white px-3 py-2 rounded-md hover:bg-pink-700 duration-300"
        >
          Sign Up
        </button>

        <p className="text-sm text-center">
          Have an account?{" "}
          <button
            type="button"
            className="text-pink-600 hover:underline"
            onClick={openLoginModal}
          >
            Login
          </button>
        </p>
      </form>

      {/* Place modal OUTSIDE the form */}
      <Login />
    </div>
  );
};

export default Signup;
