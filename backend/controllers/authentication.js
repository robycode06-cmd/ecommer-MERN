import USER from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


//Signup handler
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

//Signin handler
export async function handleSignin(req,res){
    try{
        const {email,password}=req.body;

        //gain the user
        const user = await USER.findOne({email});
        if(!user){
            return res.status(200).json({message:"User not found"})
        }
        //compare the hashed password and the user given password
        const match = await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(400).json({message:"Password is incorrect"});
        }
        //Generate jwt token
         const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
         );
         return res.json({
            message:"Login Successfully",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
            }
         })
    }
    catch(error){
        res.status(500).json({message:"Server error",error});
    }
}