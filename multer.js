const express = require("express");
const multer = require("multer");

const app = express();

const upload = multer({ dest: "uploads/" });


app.post("/upload", upload.single("file"), (req, res) => {
  res.send("file uploaded successfully");
})
app.get("/tests", (req, res) => {
  res.send("test");
});
app.post("/upload-multiples", upload.array("files", 5) , (req , res) => {
  res.json({
    message: "files uploaded",
    files: req.files,
  });
});



app.listen(3000, () => {
  console.log("server running on http://localhost:3000");
});
