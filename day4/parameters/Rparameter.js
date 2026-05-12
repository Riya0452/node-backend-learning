const express= require("express")
const app = express()
app.use(express.json())
app.get("/user/:id",(req,res)=>{
    res.send(req.params.id)
})
app.get("/student",(req,res)=>{
    console.log(req.query)
    res.json(req.query)
})
app.listen(3000,()=>{
    console.log("server running 3000")
})