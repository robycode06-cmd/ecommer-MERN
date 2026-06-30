import USER from "../model/User.js";
import bcrypt from "bcryptjs";

export async function handleUserSignup(req,res) {
    const {name,email,password}=req.body;
    //check if user already exists or not
    const userExist = await USER.findOne({email});
    if(userExist){
        return res.status(400).json({message:"user already exist"});
    }
    //Hash password 
    const hashPassword =  await bcrypt.hash(password,10);

    //create user
    await USER.create({
        name,
        email,
        password:hashPassword
    })

    res.json({message:"Sign-up successfully"})
}