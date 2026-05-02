// const express = require('express');
// const app = express();

// app.get('/',(req , res)=> {
//     res.send('hello');
// });
// app.get('/posts', (req , res)=>{
//     res.send('here are all posts!');
// });
// app.post('/posts', (req,res)=>{
//     res.send('post saved!');
// });

// app.listen(3000, ()=>{
//     console.log('server is running on http://localhost:3000/');
// });

// const express = require("express");
// const app = express();

// const isLoggedIn = true ;
// function checkLogin(req, res , next){
//     if (isLoggedIn){
//         next();
//     }else{
//         res.send("you must log in first");
//     }
// }
// app.get("/",(req , res) => {
//     res.send("public home page");

// });
// app.get("/dashboard", checkLogin , (req , res) => {
//     res.send("welcome to your dashboard");
// });
// app.get("/profile" , checkLogin , (req , res) => {
//     res.send("your profile");
// });

// app.listen(3000,() => {
//     console.log('server is running on http://localhost:3000/');
// });

const express = require("express");
const app = express();
app.use(express.json());
let posts = [
    {id:1 ,title:"first post"},
    {id:2 , title:"second post"}
]
app.get("/posts", (req , res)=> {
    res.json(posts);
});
app.post("/posts", (req , res )=>{
    const newPost = {
        id: posts.length + 1,
        title: req.body.title
        
    };
    posts.push(newPost);
    res.status(201).json(newPost);
})
app.delete("/posts/:id", (req , res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(post => post.id !== postId);
    res.send("post deleted");
});
app.patch("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) return res.send("post not found");
  if (req.body.title !== undefined) {
    post.title = req.body.title;
  }
  if (req.body.likes !== undefined) {
    post.likes = req.body.likes;
  }
  if (req.body.name !== undefined) {
    post.name = req.body.name;
  }
  res.json(post);
});
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  posts[index] = {
    id: id,
    title: req.body.title,
    likes: req.body.likes,
    name: req.body.name,
  };
  res.json(posts[index]);
});
app.listen(3000,() =>{
    console.log("server is running on http://localhost:3000/");
});
