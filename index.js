const express = require('express')

const app = express()
app.use(express.json())

app.get('/ping', (req, res) => {
    res.send("pong")
    console.log("pong")
    console.log(req.headers['cf-connecting-ip'])
})

// 
app.post('/:id/prompt', (req, res) => {
    console.log(req.params.id)
    console.log(req.body)
    res.status(200).json({ success: true, message: "Success"})
})

app.listen(3000, () => {
    console.log('Server running')
}) 
