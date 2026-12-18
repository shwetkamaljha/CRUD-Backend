import express from "express";
import dotenv from  "dotenv"
import mongoose from "mongoose"
import methodOverride from "method-override"
import path from "path"
import { fileURLToPath } from "url";
import userRoutes from "./routes/userRoutes.js"

dotenv.config();
const app = express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename);

//Middleware :- Middlware acts between request & response and handle operations like conversion to json  , implementing security feature , controlls accessibility etc.

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(methodOverride("method"))
app.use(express.static(path.join(__dirname,"public")))
app.use(express.static(path.join(__dirname, "views")))

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MonogoDB Connected"))
.catch( err => console.log("DB Error", err))

app.use("/",userRoutes);

const PORT = process.env.PORT||3000;
app.listen(PORT ,()=>console.log(`Server Running on http://localhost:${PORT}`))