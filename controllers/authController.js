import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
//   console.log("Email, password",email,password)
  const admin = await User.findOne({ email });
  if (!admin) return res.status(400).json({ message: "Invalid email" });
//   console.log("Admin ==>",admin)
//   const valid = await bcrypt.compare(password, admin.password);
//   if (!valid) return res.status(400).json({ message: "Invalid password" });
//   console.log()
  const token = jwt.sign({ id: admin._id }, "SECRET123", { expiresIn: "7d" });
//   console.log("Token ==>",token)
  res.json({ token, user: admin });
};
