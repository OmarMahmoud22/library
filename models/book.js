const mongoose = require('mongoose')

const BookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true

    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Author',
        require:true
    }

},{timestamps:true})

const book = mongoose.model('Book',BookSchema)
module.exports = book