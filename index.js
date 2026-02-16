const express = require("express");
const { request } = require("http");
const app = express();
const path = require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const port = 200;

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
});

app.get("/:id/:username",(req,res)=>{
    let {id,username} = req.params;
    const instaData = require("./views/data.json"); //instaData{cats:{},dogs:{}}
    const data = instaData[username]; //cats/dogs{name,follower,followeing,post:{}}
    if(data){
             res.render("instha.ejs",{data});
    }
    else{
        res.render("error.ejs");
    }
});
