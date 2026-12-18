import express from "express"
import path from "path"
import { fileURLToPath } from "url"

const router = express.Router()

import {createUser , getUsers , updateUser, deleteUser} from "../controllers/userController.js"
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

router.get("/" , (req , res)=>{
    res.sendFile(path.join(__dirname,"../views/viewUsers.html"))
})

router.get("/view-users" , (req , res)=>{
    res.sendFile(path.join(__dirname,"../views/viewUsers.html"))
})

router.get("/updateUser" , (req , res)=>{
    res.sendFile(path.join(__dirname,"../views/updateUser.html"))
})

router.post("/create", createUser);
router.get("/api/users", getUsers);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);

export default router;