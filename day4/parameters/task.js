const express = require("express")

const app = express()

app.get("/book/:id",(req,res)=>{

    const bookId = req.params.id

    const authorName = req.query.author

    res.json({
        id: bookId,
        author: authorName
    })

})

app.listen(3000,()=>{
    console.log("server running at http://localhost:3000")
})