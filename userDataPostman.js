const express = require("express");
const app = express();
app.use(express.json());
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const mongoose = require('mongoose');//using monogodb in nodejs
const { type } = require("os");

const userSchema = new mongoose.Schema({
  firstName:{
    type:String,
    required :True,
  },
  lastName:{
    type:String,
    required:True,
  },
  email:{
    type:String,
    required:True,
    unique:True,
  },
  jobTitle:{
    type:String,
  },
  gender:{}
})

app.use(express.urlencoded({ extended: false }));

app.get("/api/users", (req, res) => {
  return res.json(users);
});
app.get("/users", (req, res) => {
  const userName = users.map((user) => ({
    Name: `${user.first_name} ${user.last_name}`,
  }));
  return res.json(userName);
});
app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => {
      if (user.id === id) {
        return res.json(user);
      }
    });
    // res.send(users);
  })
  .patch((req, res) => {
    // edit user with id
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    // delete user with id
    const delId = Number(req.params.id);
    const delIndex = users.findIndex(user=> user.id === delId);
    users.splice(delIndex,1); // splice deletes the element 1 is the range how far we have to delete 
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),()=>{
        res.json({message:"deleted"});
        console.log(`deleted id - ${delId}`);
    });
  });

app.post("/api/users", (req, res) => {
  const body = req.body;
  users.push({ ...body, id: users.length + 1 });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({ status: "pending" });
  });
});

app.listen("2025", () => {
  console.log(
    `server is live at ............. http://localhost:2025/api/users`
  );
});
