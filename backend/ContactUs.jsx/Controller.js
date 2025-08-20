import { contactModel } from "./Model.js"

 export const ContactSave = async(req,res)=>{
try {
console.log(req.body);

    const {name,email,message} = req.body
    await contactModel.create({name,email,message})
  
res.status(201).json({
    success:true,
    message:"detail Upload successfully"
})
} catch (error) {
   console.log(error.message);
   res.json({
    success:false,
    message:error.message
   })
    
}
}