import User from "../model/user.model.js";
import bcryptjs from "bcryptjs";
import mongoose from "mongoose";

// ✅ Signup
export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const normalizedEmail = email?.trim().toLowerCase();

    if (!fullname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the password
    const hashPassword = await bcryptjs.hash(password, 10);

    // Save user
    const createdUser = await User.create({
      fullname, 
      email: normalizedEmail,
      password: hashPassword,
      role: adminEmail && normalizedEmail === adminEmail ? "admin" : "user",
    });

    //sending created message 
    return res.status(201).json({
      message: "User created successfully",
      user: {
        _id: createdUser._id,
        fullname: createdUser.fullname,
        email: createdUser.email,
        role: createdUser.role,
      },
    });
  } catch (error) {
    console.error("Server Error occurred:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// ✅ Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const normalizedEmail = email?.trim().toLowerCase();

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Success
    return res.status(200).json({
      message: "Login successful",
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      role: user.role || (adminEmail && user.email === adminEmail ? "admin" : "user"),
    });


  } catch (err) {
    console.error("Server Error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
