
import bcrypt from "bcryptjs";
import { jwt } from "jsonwebtoken";
import userModel from "../Models/userModel";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ success: false, message: "Missing Details" });
  }

  // if name, email, password are available then the execution will reach here

  try {
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.json({ success: false, message: "User already exisits" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new userModel({ name, email, hashedPassword });

    // user is created now we have to save the user to the database
    await user.save();
    const token = ; 

  } catch (error) {
    res.json({ success: "false", message: error.message });
  }
};
