const http = require("http");
const fs = require('fs');
const url = require('url')
const now = new Date;
const myServer = http.createServer((req,res)=>{
    const log = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()} :${req.url}:new request recieved \n`;
    console.log(log);
    
    fs.appendFile('log.txt', log ,(err,data)=>{
        //not using sync so that it doesnot delay
        const myUrl = url.parse(req.url,true);
        console.log(myUrl);
        switch(myUrl.pathname){
            case '/':res.end("HomePage");
            break
            case '/about':
                const userName = myUrl.query.myName
                res.end(` Hi ${userName} \n I am the half blood prince`)
                console.log(`<h1>${userName} we are here<h1>`);
                
            break
            default:res.end('------ 404 ---------');
        }      
        // res.end("hello welcome to server ")
    });
    // console.log(res); helps to show all the details 
    
})
myServer.listen(3335,()=>{
    console.log(`server started`);
})