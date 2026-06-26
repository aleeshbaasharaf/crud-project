import console, { error } from "console";
import mongoose from "mongoose"
import express from "express"
import cors from "cors"
import { Employee } from "./models/employee.js";
import { json } from "stream/consumers";



mongoose.connect("mongodb://localhost:27017/EMS")
.then(()=>{console.log("MongoDB connected succesfully")})
.catch((error)=>{console.log("connection failed")});


const server=express();
server.use(express.json());

server.use(cors({origin:"http://localhost:5173"}))

server.listen(5000,()=>{console.log("server started at port 5000")});
server.post("/addemp",async(req,res)=>{
    try{
        const{name,age,Designation,Salary}=req.body
        console.log(name,age,Designation,Salary)
        const exist=await Employee.findOne({name:name})
        if(exist){
            return res.status(400).json({message:"employee already registered"});
            
        }
    const newemp =new Employee({
        name:name,
        age:age,
        designation:Designation,
        salary:Salary,
    }) 
    await newemp.save()
    return res.status(200).json({message:"registerd succesfully"})}

    catch(e){
        return res.status(500).json({message:servererror})
        console.log(e)
    }
});
server.get("/getEmp",async (req,res)=>{
    try{
const allEmployee=await Employee.find()
return res.status(200).json({message:"all Employee get",Employee:allEmployee});
    }
    catch(e){
        console.log(e)
    }
})
server.get("/getEmpDetails/:id",async(req,res)=>{
    // console.log("hiiiiiiiiiiii");
    
try{

    const id=req.params.id
console.log("hit",id);
const details=await Employee.findById(id)
return res.status(200).json({message:"success",details});
}
catch(e){
    console.log(e.respones)
}

})
server.put("/updateEmp/:id",async(req,res)=>{
    try{
        console.log(req.body)
        console.log(req.params.id)
                const{name,age,Designation,Salary}=req.body
        const id=req.params.id
        if(!id||!name||!age||!Designation||!Salary){
            return res.status(400).json({message:"not found"});
        }

        const update=await Employee.findByIdAndUpdate(id,{name:name,age:age,designation:Designation,salary:Salary})
        return res.status(200).json({message:"successfully update"})
    }
    
    catch(e){
        console.log(e)
                return res.status(500).json({message:"servererror"})

    }
})
server.delete("/deleteEmp/:id",async(req,res)=>{
try{
    const id=req.params.id
    const deleteEmp=await Employee.findByIdAndDelete(id)
    return res.status(200).json({message:"successfully delete"})


}
catch(e){
    console.log(e)
    return res.status(500).json({message:"server erorr"})
}
})
