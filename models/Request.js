const mongoose = require('mongoose')

const RequestSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    prompt: {
        type: String,
        required: true
    },
    status: {
        esm: ['updated', 'canceled', 'completed', 'created'],
        type: String
    },
    completedAt: {
        type: Date
    },
    flag:{
        type: String
    },
    context: {
        type: String
    }
})

module.exports = mongoose.model('Requests', RequestSchema)