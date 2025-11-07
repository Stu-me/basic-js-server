const express = require('express');
const app = express();

// making of the middlewares

app.use('/about',(req,res,next)=>{
    console.log("-------- first -----------");
    next();
})

app.get('/',(req,res)=>{
    console.log("main");
    
        res.send("\n------- finally in the main ------------")
})

app.get('/about',(req,res)=>{
    console.log("about");
        res.send("\n------- in the about page ------------")
})
app.listen(3000,()=>{
    console.log("we have it boys ");
})