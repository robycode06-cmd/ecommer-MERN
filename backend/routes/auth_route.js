import express from "express";
import { handleUserSignup } from "../controllers/authentication.js";

const router = express.Router();

router.post('/signup',handleUserSignup);
router.get('/signup',(req,res)=>{
    return res.send("signup");
})
export default router