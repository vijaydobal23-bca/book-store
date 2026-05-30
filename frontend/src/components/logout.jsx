import React from "react";
import { useAuth } from "../context/authProvider";

const Logout = () => {
  const [authUser, setAuthUser] = useAuth();

  function handleLogOut() {
    try {
      setAuthUser(null); // ✅ clear context
      localStorage.removeItem("users"); // ✅ clear local storage
      console.log("Logout successful ✅");
      window.location.reload(); // ✅ refresh UI
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <button
        className="p-3 bg-red-700 text-white rounded-md hover:bg-red-800 duration-300"
        onClick={handleLogOut}
      >
        Logout
      </button>
    </div>
  );
};

export default Logout;