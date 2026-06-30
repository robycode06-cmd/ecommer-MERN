import express from "express";
import { handleUserSignup,handleSignin } from "../controllers/authentication.js";

const router = express.Router();

router.post('/signup',handleUserSignup);
router.post('/login',handleSignin);
router.get('/signup',(req,res)=>{
    return res.send("signup");
})
export default router