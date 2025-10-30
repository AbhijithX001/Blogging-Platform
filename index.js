const express = require("express");
const app =express();
PORT=8000;
const path=require("path");
const {v4:uuid}=require("uuid");
const methodoverride = require("method-override");

app.use(express.urlencoded({extended: true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodoverride("_method"));

let posts=[
    {
        id: uuid(),
        user:"abhijith",
        blog:"hi there i want to tell about coding"
    },
    {
        id: uuid(),
        user:"amal",
        blog:"hi ther i want to tell about hardwork"
    }
];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});
app.post("/posts",(req,res)=>{
    let {user,blog}= req.body;
    let id= uuid();
    posts.push({id,user,blog});
    res.redirect("/posts")    
    
});
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    if (post){
        res.render("show.ejs",{post});
    }else{
        res.send("no such user");
    }
});

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("edit.ejs",{id,post});
});
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newContent= req.body.blog;
    let post=posts.find((p)=>id===p.id);
    post.blog=newContent;
    res.redirect("/posts")

});
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts");

});
app.listen(PORT,()=>{
    console.log(`port->${PORT}, started and listening in`);
});
