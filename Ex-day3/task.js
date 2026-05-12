const express =require("express")
const app=express()
app.use(express.json())
app.get("/",(req,res)=>{
    res.json({
        product:"Laptop",
        price:5000
    })
})
app.get("/student",(req,res)=>{
    console.log(user)
    res.json({
        name:"misty",
        batch:"btech"
    })
})
app.post("/student",(req,res)=>{
    console.log(req.body)
    res.json({
        message:"student receive",
        data:req.body
    })
})
app.listen(3000,()=>{
    console.log("host running at http://localhost:3000")
})
