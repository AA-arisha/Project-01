const express = require('express');
const app = express();
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const mongoose = require("mongoose");
const { type } = require('os');

mongoose
.connect("mongodb://127.0.0.1:27017/p1")
.then( () => console.log("MoongoDb Connected") )
.catch( (err) => console.log("Mongo Error", err  ) );

const userSchema = new mongoose.Schema({
    first_name:{
        type: String,
        required: true
    },
    last_name:{
        type: String,
        required: true
    },
    email:{
        type:String,
        required : true,
        unique : true
    },
    ip_address:{
        type: Number,
        required : false
    }
})



app.use( express.urlencoded({ extended: false }) )

app.get('/users' , (req, res)=>{
    const html = `<ul>
                    ${users.map( (user)=> `<li>${user.first_name}</li>` ).join("")}
                 </ul> `
    res.send(html);
})

app.get("/api/users/:id", (req,res)=>{
    const id = Number( req.params.id );
    const user = users.find((user) => user.id === id);
    return res.json(user);
})
// app.post("/api/users/", (req,res)=>{
//     return res.json( {status:"pending"} );
// })

app.post ("/api/users/" , (req,res) =>{
    const body = req.body;
    users.push( { ...body , id: users.length + 1 }  );
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) =>{
        return res.json( {status : "pending"} )
    } )
    console.log("Body" , body);
    
} )

app.listen(8000, ()=> console.log("server started at post 8000"))
