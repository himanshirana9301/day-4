const express = require("express")

const app = express()

app.use(express.json())

const notes = []

app.post("/notes", (req, res) => {
    console.log(req.body)
    notes.push(req.body)
    res.send("notes created")
})


app.get("/notes", (req, res) => {
    res.send(notes)
})

app.delete("/notes/:index",(req,res)=>{
    delete notes[req.params.index]
    res.send("notes deleted")
})

app.put("/notes/:index",(req,res)=>{
    notes[req.params.index] = req.body
    res.send("mosified notes")
})
 app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].description = req.body.description
    res.send("description modified")
 })
module.exports = app