const express = require('express');
const app = express();

// trying to authenticate without middlwares dumb way
app.get('/health-checkup/:kid',(req,res)=>{
    const userName = req.headers.username;//all the letters are made lowercased in the headers
    const password = req.headers.password;
    const kidneyId = Number(req.params.kid);
    // identity check
    if(userName != 'sundu' || password !='pass'){
        res.status(400).json({msg:"something is up with your inputs"});
        return;
    }
    // kidney number check;
    console.log(kidneyId);
    
    if(kidneyId != 1 && kidneyId !=2){
        res.status(400).json({msg:"something is wrong with with your number of kidney"});
        return;
    }
    //final message
    res.json({msg:"your kidney is fine dude "})

});
app.listen(3003,()=>{
    console.log("server is live gentle men ");
})
/*
| Option                              | Good?              | Why                |
| ----------------------------------- | ------------------ | ------------------ |
| `app.use(middleware)`               | ✅                  | global behavior    | .use make it for all
| `app.get(..., middleware, handler)` | ✅                  | per-route behavior |// specific to that route or get 
| Middleware logic inside route       | ⚠️ only tiny logic | keeps code sane    |
| Copy-paste logic into every route   | ❌                  | rookie disaster    |

*/ 