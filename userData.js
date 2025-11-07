const express = require('express');
const app = express();

const users = require('./MOCK_DATA.json');
// :id  - makes the id variable that user can input any 
app.get('/api/users/:id',(req,res)=>{
    const id= Number(req.params.id);
    const user = users.find((user)=>{
        if(user.id === id){
            return res.json(user);
        }
    })
    res.send(users);
})
app.listen('2025',()=>{
    console.log(`server is live at .............2025`);
})
// app.route("locatioin").get.post... in this route we can assing the same path with different function 
// together so that we can make changes to route and will affect all