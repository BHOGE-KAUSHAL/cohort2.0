const server = require('express')

const app = server(); // server create krna 

app.get('/',(req,res)=>{
    res.send('Hello World') // jab bhi home page pe jayenge to hello world show hoga
})

app.get('/about',(req,res)=>{
    res.send('This is about page') 
})
app.listen(3000) // server ko 3000  start krna