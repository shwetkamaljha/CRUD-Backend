import User from "../model/userModel.js"

export const createUser = async (req , res)=>{
    try{
    const {name , email , age} = req.body
    const existing = await User.findOne({email})
    if(existing) return res.status(400).send("Bad Request User Already Exist")
        await User.create({ name, email, age })
        res.status(201).send("User Created")
    }
    catch(err){
        res.status(500).send(err.message)
    }
}

export const updateUser = async (req , res)=>{
    try{
    const {name , email , age} = req.body
    const updatedUser = await User.findByIdAndUpdate(req.params.id , {name , email , age} ,{ new: true, runValidators: true } )
    if(!updatedUser) return res.status(404).send(" User Not Exist")
        res.status(200).send("User Updated")
    }
    catch(err){
        res.status(500).send(err.message)
    }
}

export const getUsers = async (req , res)=> {
    try{
       const user = await User.find()
      res.json(user)
    }
    catch(err){
         res.status(500).send(err.message)

    }
}

export const deleteUser = async (req , res)=>{
    try{
    const deleted = await User.findByIdAndDelete(req.params.id  )
    if(!deleted) return res.status(404).send(" User Not Exist")
        res.status(200).send("User Deleted Successfully")
    }
    catch(err){
        res.status(500).send(err.message)
    }
}