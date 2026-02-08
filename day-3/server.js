const express = require("express");

const app=express(); // helps us to read data from body 


app.use(express.json());

const notes=[] // store data in array

// post request to create a note
app.post("/notes",(req,res)=>{

    console.log(req.body);

    notes.push(req.body);

    res.send("Note created successfully")
})
// get request to fetch all notes

app.get("/notes",(req,res)=>{
    res.json(notes);
})

// app.listen use to start the server
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})