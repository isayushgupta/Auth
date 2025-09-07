import { verify } from "jsonwebtoken";
import mongoose, { mongo } from "mongoose"; 

const userSchema = new mongoose.Schema(
    {
        name : {type:String, required:true}, 
        email : {type:String, required:true, unique: true},
        password :{trype:String, required:true},
        verifyOtp :{type:String, default: ''}, 
        verifyOtpExpiredAt :{trype:number, default: 0}, 
        isAccountVerified :{type:Boolean, default: false}, 
        resetOtp :{type:String, default: ''}, 
        resetOtpExpireAt:{type:Number, default:0},        
    }
); 

// const userModel = mongoose.model('user', userSchema);   // this code will create an user model again and again whenever the code is used se below code will be used

const userModel = mongoose.model('user', userSchema); 

export default userModel; 