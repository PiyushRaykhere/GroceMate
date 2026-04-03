import { Router } from 'express'
import Productdetails from '../models/productdetails.js'

let router = Router()



//Apis--------------
router.get('/getList', async (req, res)=>{
     let Pdetais = await Productdetails.find({})
     res.json(Pdetais)
})



router.post('/add', async (req, res)=>{

     let Pdetails = new Productdetails({
        name:req.body.name,
        image:req.body.image,
        count:req.body.count,
        description:req.body.description,
        category:req.body.category
     })

     let Saveddetails = await Pdetails.save() //database me save krba diya
     res.json(Saveddetails)  //frontend ko de dia
})


export default router;

