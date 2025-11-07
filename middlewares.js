const express = require('express');
const app = express();
app.use((req,res,next)=>{
    console.log('REQUEST RECIEVED:',req.method ,req.url);
    next();
});
app.use((req,res,next)=>{
    console.log("khatee hai khud na kisse ");
    next();
});
app.use((req,res,next)=>{
    console.log("jhaan mein sabhi ko mujhe");
    next();
});
app.get('/',(req,res)=>{
    res.send('Home Page');
});
app.get('/about',(req,res)=>{
    res.send('ABOUT PAGE');
});
app.listen(3000,()=>{
    console.log("server started running at 3000");
})
