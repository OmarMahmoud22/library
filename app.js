require('dotenv').config()
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const port = process.env.PORT || 3000
const Author = require('./models/author')
const Book = require('./models/book')


app.use(express.json())

async function main(){
    try{
    await mongoose.connect(process.env.MONGPDB_URL)
    console.log("connected")
    }
    catch(error){
        console.log(error)
    }

}
main()





app.post('/api/author' , async(req,res)=>{
    try{
        const {name} = req.body
        if (!name) return res.status(400).json({
            msg:"faild must add"
        })
        const author = await Author.create(req.body)
        res.status(201).json({
            msg:"created",
            data:author
        })

    }
    catch(error){
        res.status(500).json({
            error:err.msg
        })
        console.log(error)
    }
})

app.get('/api/author' , async(req,res)=>{
    try{
        const author = await Author.find()
        res.status(201).json({
            msg:"geted",
            data:author

        })
    }
    catch(error){
        res.status(500).json({
            error:err.msg
        })
        console.log(error)
    }
})
app.post('/api/books',async(req,res)=>{
    try{
        const {title,author} =req.body
        if(!title || !author) return res.status(400).json({
            msg:"must add all feilds"
        })
        const book = await Book.create(req.body)
        res.status(201).json({
            msg:"created",
            data:book
        })
    }
    catch(error){
        res.status(500).json({
            error:err.msg
        })
        console.log(error)
    }
    
})

app.get('/api/books' , async(req,res)=>{
    try{
        const book = await Book.find().populate('author')
        res.status(201).json({
            msg:"geted",
            data:book

        })
    }
    catch(error){
        res.status(500).json({
            error:err.msg
        })
        console.log(error)
    }
})







app.listen(port,()=>{
    console.log(`conected with ${port}`)
})
