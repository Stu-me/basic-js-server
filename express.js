const express = require('express');
const app = express();

const port = 4000;

app.get('/',(req,res)=>{
    res.send("Hi welcome to Home buddy");
})
app.get('/about',(req,res)=>{
    res.send("Hi welcome to about buddy");
})
app.get('/marks',(req,res)=>{
    res.send("its all materialistic");
})
app.listen(port,()=>{
    console.log(`server started at ${port}`);
    
})