const mongoose = require("mongoose");
const chat = require("./models/chat.js");


main().then(()=>{
    console.log("Connected to MongoDB successfully");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsApp');

}
 
let allchats = [

    {
        from: "anil",
        to: "shreya",
        msg: "Hello Shreya!",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "anil",
        msg: "Bro are you coming today?",
        created_at: new Date()
    },
    {
        from: "shreya",
        to: "priya",
        msg: "Call me when free.",
        created_at: new Date()
    },
    {
        from: "kiran",
        to: "rahul",
        msg: "Send the notes please.",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "kiran",
        msg: "I uploaded the files.",
        created_at: new Date()
    },
    {
        from: "manoj",
        to: "anil",
        msg: "Let’s meet tomorrow.",
        created_at: new Date()
    },
    {
        from: "rohan",
        to: "manoj",
        msg: "Did you check the assignment?",
        created_at: new Date()
    },
    {
        from: "sneha",
        to: "rohan",
        msg: "I will be late today.",
        created_at: new Date()
    },
    {
        from: "varun",
        to: "sneha",
        msg: "Okay no problem.",
        created_at: new Date()
    },
    {
        from: "megha",
        to: "varun",
        msg: "Did you finish the project?",
        created_at: new Date()
    }

];

chat.insertMany(allchats)