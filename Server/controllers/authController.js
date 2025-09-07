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

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {expiresIn: '7d'});

    res.cookie('token', token, {
      httpOnly : true, secure: process.env.NODE_ENV === "production" , 
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', 
      maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return res.json({ success: true });

  } catch (error) {
    res.json({ success: "false", message: error.message });
  }
}



export const login = async (req,res) => {
  const {email, password} = req.body; 
  // for loggin in user we do not need name

  if(!email || !body)
  {
    return res.json({success : false, message: "Email and Password are required"});
  }

  try{
    const user = await userModel.findOne(email);

    // first we check whether the email add exists or not
    if(!user)
    {
      return res.json({success: false, message:"Invalid email"})
    }

    // now if use exists then we need to verify the password 

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch)
    {
      return res.json({success: false, message: 'Invalid password'}); 
    }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
        expiresIn: "7d"});

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
      });


      return res.json({success: true});
  }

  catch(error)
  {
    return res.json({success: false, message: error.message});
  }

}


export const logout = async (req, res)=>{
      try{
        res.clearCookie("token", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        }); 
        
        return res.json({success :true, message: "Logged Out"})
      }

      catch (error)
      {
        return res.json({success:"false", message:error.message})
      }


}