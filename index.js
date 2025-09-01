import express from "express"
import mongoose from "mongoose"

const app = express()
const connecionString = "mongodb+srv://admin:123@cluster0.azouqdo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(connecionString).then(()=>{
    console.log("Connected to the DB successfully")
}

).catch(()=>{
     console.log("Failed to connect to the DB")
})

app.get("/" , (req , res)=>{
    console.log("get request")
    res.json({ 
        message : "request recived"
    })
})

app.listen(3000 , ()=>{
    console.log("Server started on port 5000")
})