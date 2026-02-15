const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required:[true,'Please add a title'],
        trim:true
    },
    amount: {
        type: Number,
        required:[true,'Please add a Number'],
    },
    category: {
        type: String,
        required:[true,'Please add a Category'],
        trim:true
    },
    date: {
        type: Date,
        default: Date.now
    },
    description: {
        type: String,
    },
},{
    timestamps:true
})

module.exports = mongoose.model('Transaction',transactionSchema)