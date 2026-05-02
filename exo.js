const exo = require("express");
const app = exo();
app.use(exo.json());
let posts = [
  { id: 1, title: "patapim", likes: 6, author: "adem" },
  { id: 2, title: "perper", likes: 4, author: "noursine" },
];

function authorCheck(req, res, next) {
  const { author } = req.query;
  if (!author) {
    res.send("author not found!");
  }
  next();
}
app.get("/my-post", authorCheck, (req, res) => {
  const myautho = req.query.author;
  const myposts = posts.filter((post) => post.author === myautho);
  res.json(myposts);
});

app.get("/post/top", (req, res) => {
  const top = posts.reduce((max, post) => {
    return post.likes > max.likes ? post : max;
  });
  res.json(top);
});
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  posts[index] = {
    id: id,
    title: req.body.title,
    likes: req.body.likes,
    author: req.body.author,
  };
});

app.post("/posts", (req, res) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    author: req.body.author,
    likes: req.body.likes,
  };
  posts.push(newPost);
  res.status(201).json(newPost);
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
  if (req.body.author !== undefined) {
    post.author = req.body.author;
  }
  res.json(post);
});
app.get("/posts", (req, res) => {
  res.json(posts);
});

app.delete("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  posts = posts.filter((post) => post.id !== postId);
  res.send("post deleted");
});

app.listen(3000, () => {
  console.log("server is running on http://localhost:3000/");
});
