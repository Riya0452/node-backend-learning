const express =require("express")
const app=express()
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("welcome to first Homepage of express backend")
})
app.get("/about",(req,res)=>{
    res.send("welcome to About Page")
})
app.get("/user",(req,res)=>{
    res.json({
        name:"Misty",
        role:"backend learner"
    })
})
app.post("/user",(req,res)=>{
    console.log(req.body)
    res.json({
        message:"user recieved",
        data:req.body
    })
})
app.listen(3000,()=>{
    console.log("server running on port 3000 at http://localhost:3000")
})
