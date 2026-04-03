import { Router} from 'express'
import User from '../models/user.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

let router = Router()


//Apis---------------
router.get('/getList', async (req, res)=>{
    let alluser = await User.find({})
    res.json(alluser)
})


//signup--------------
router.post('/signup', async (req, res)=>{
    let {user, email, password, profilepicture, age} = req.body;
    
    let newuser = new User({
        user,
        email,
        password:await bcrypt.hash(password, 10),
        profilepicture,
        age
    })

    try{
      let Saveddata = await newuser.save()
      
      let Res = {
        token:jwt.sign({id: Saveddata.id}, process.env.JWT_SECRET, {expiresIn:"30d"}),
        user:Saveddata
        
      }
      res.status(201).json(Res)
    //   res.status(201).json({message:'regestration successfull'})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }

})


//login----------------
router.post('/login', async (req, res)=>{

    let {email, password} = req.body;

    let user = await User.findOne({email})
    if(!user){
       return res.json({message:" User Not Found , token"})}
 
    let Validpassword = await bcrypt.compare(password, user.password)
    if(!Validpassword){
        return res.json({message:"Invalid password"})}


    let token= jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn:"30d"})
    res.json({token, user})
    
})




export default router;

