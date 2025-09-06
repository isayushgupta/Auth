import express from "express";
import cors from "cors"; 
import  'dotenv/config';
import cookieParser from "cookie-parser";

const app = express(); // returns and instance of a server

const port = process.env.PORT || 4000; 
// if we have portNo in the env variable than it will be used

app.use(express.json()); 
app.use(cookieParser()); 
app.use(cors({credentials:true})); 

app.get('/',(req, res)=>{
    res.send("API Working")
})

app.listen(port, ()=>{
    console.log(`Server is listening on PORT:${port}`);
}); 
