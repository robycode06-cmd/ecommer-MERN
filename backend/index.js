import  express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/auth_route.js";

//config
dotenv.config();//bcoz we want to connect with dotenv config=setting or load the port an other varigbles

//handler 
const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use('/',router)
//routes 
app.get('/',(req,res)=>{
    return res.send("hello");
})
//connect db
connectDB(process.env.MONGO_URL)
.then(()=>{console.log("Mongo Db is connected")})
.catch((error)=>{console.log("Mongo err",error)})

//listener
app.listen(8000,()=>{console.log("Server is started at port",8000)});