// stores google agenda events to avoid some unknow call id(?)
const mongoose = require('mongoose')

const RequestSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    prompt: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model('Requests', RequestSchema)