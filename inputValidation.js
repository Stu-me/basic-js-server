const express = require('express');
const app = express();

app.use(express.json());

app.post("/health-checkup",(req,res)=>{
    //we are expecting kidneys to be array 
    const kidney = req.body.kidneys;
    const kidneyLength = kidney.length;
    res.send(`Number of kidneys you have is ${kidneyLength}`);
});
app.listen(4000,()=>{
    console.log("server is live");
});

// just in case kisse madharchod ne attu jhattu imputs dedii toh 
//global middlewares 

app.use((err,req,res,next)=>{
    res.json({msg:"bhoosdikaa ke madharchod macchhar ki jhaant "})
})