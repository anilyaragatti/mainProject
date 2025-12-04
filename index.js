 const express = require('express');
const app = express();
const mongoose = require("mongoose")
const path = require("path");
const chat = require("./models/chat.js")
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));


main().then(()=>{
    console.log("Connected to MongoDB successfully");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsApp');

}

// let chat2 = new chat({
//     from:"anil s",
//     to:'shreya',
//     msg:"hello shreya",
//     created_at:new Date()

// });

// chat2.save().then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });
 
const port = 8088;

app.get("/",(req,res)=>{
    res.send("root is working");
});

// indexe.js Rout
app.get("/chats", async (req,res)=>{
    let chats = await chat.find();
    // console.log(chats);
    res.render("index.ejs", {chats})
})
// NEW rout
app.get("/chats/new", (req,res)=>{
    res.render("new.ejs");
});
//create Route 
app.post("/chats", (req,res)=>{
    let {from,to ,msg} = req.body;
    let newChat = new chat({
        from:from,
        msg:msg,
        to:to,
        created_at:new Date()
    });
    newChat.save().then((res)=>{
        console.log(res);
    }).catch((err)=>{
        console.log(err);
    });
    res.redirect("/chats")

});

//edit Rout

app.get("/chats/:id/edit", async (req,res)=>{
    let {id} = req.params;
    let Chat = await chat.findById(id);
    res.render("edit.ejs", {Chat});
});

//Update

app.put("/chats/:id",async(req,res)=>{
    let {id} = req.params;
    let{msg:newMsg} = req.body;
    let updatedChat = await chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true, new:true});
    console.log(updatedChat);
    res.redirect("/chats");

});








app.listen(port, ()=>{
    console.log(`Request received on port ${port}`);
})