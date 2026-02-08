// server create krna
// server ko confing karna 

const express = require("express");

const app = express();  // server create ho jata hai

app.use(express.json()) // json data ko read krne ke liye middleware use krna padta hai
const notes = []
app.get('/',(req,res)=>{
    res.send("hello world")
}) 
// post /notes
app.post('/notes',(req,res)=>{
    console.log(req.body);
    notes.push(req.body)
    console.log(notes);
    res.send("notes created")
})
// get /notes
app.get('/notes',(req,res)=>{
    res.send(notes)
})

// delete /notes/:index

app.delete("/notes/:index",(req,res)=>{
    delete notes[req.params.index]
    res.send("notes deleted successfully")   
})

// patch /notes/:index     eg- idx - 0,1,2,3,4
// req.body={description:"sample modification description"}

app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].description=req.body.description
    res.send("notes updated successfully")
})
module.exports = app;
