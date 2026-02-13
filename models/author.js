const mongoose = require('mongoose')

const AuthorSchema = new mongoose.Schema({
    name:{
        type:String
    }
})

const author = mongoose.model('Author',AuthorSchema)
module.exports = author