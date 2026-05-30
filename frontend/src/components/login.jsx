import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useAuth } from "../context/authProvider"; // ✅ import added

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [authUser, setAuthUser] = useAuth(); // ✅ context hook

  const onSubmit = async (data) => {
    console.log(data);
    const userInfo = { email: data.email, password: data.password };
    console.log(userInfo);

    await axios
      .post("http://localhost:3000/user/login", userInfo)
      .then((res) => {
        if (res.data) {
          alert("Login successful ✅");

          // ✅ Save login state
          setAuthUser(res.data);
          localStorage.setItem("users", JSON.stringify(res.data));

          // ✅ Close modal and reload
          document.getElementById("my_modal_3").close();
          window.location.reload();
        }
      })
      .catch((err) => {
        console.log(err);
        alert("Error: " + (err.response?.data?.message || "Login failed"));
      });
  };

  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form onSubmit={handleSubmit(onSubmit)}>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => document.getElementById("my_modal_3").close()}
            >
              ✕
            </button>

            <h3 className="font-bold text-lg">Login</h3>

            <div className="mt-4">
              <input
                type="text"
                placeholder="Enter your Email"
                className="w-80 px-3 border rounded-md outline-none p-2"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="mt-4">
              <input
                type="password"
                placeholder="Password"
                className="w-80 px-3 border rounded-md outline-none p-2"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex justify-between mt-4 items-center">
              <button
                type="submit"
                className="w-1/2 bg-pink-600 text-white px-3 py-1 hover:bg-pink-700 duration-300 rounded-md"
              >
                Login
              </button>
              <p>
                Not registered?{" "}
                <Link
                  to="/signup"
                  className="underline text-blue-600 cursor-pointer"
                >
                  Sign-up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default Login;
