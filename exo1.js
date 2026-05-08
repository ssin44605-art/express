const express = require("express");
const multer = require("multer");
const app = express(); 
const upload = multer({ dest: "/submissions" });

app.use(express.json());
 let submissions= [
  {
    id: 1,
    studentName: "razan",
    notes: 20,
    file: "file.pdf",
    course: "web_dev",
    submittedAt: "5/10/2026",
  },
  {
    id: 2,
    studentName: "adem",
    notes: 19,
    file: "file2.pdf",
    course: "cyber_sec",
    submittedAt: "4/12/2024",
  },
  
];

// const app = express();



 function teacherCheck(req, res, next) {
   const { role } = req.query;
   if (role !== "teacher") {
     res.status(400).json({ error: "only teacher" });
   }
   next();
 }
  


// app.patch("/submissions/:id", teacherCheck, (req, res) => {
//    const postId = parseInt(req.params.id);
//    posts = posts.filter((post) => post.id !== postId);
//   res.send("submittion deleted");
// });

// app.patch("/submissions/:id/grade", teacherCheck, (req, res) => {
//   const postId = parseInt(req.params.id);
//   posts = posts.filter((post) => post.id !== postId);
//   const grade = 0 ;
//   if (grade >20) {
//     res.send("you can not grade more than 20")
//   } else if (grade <0) {
//     res.send("you can not grade lower than 0")
//   }return;
//   res.send(post);
// });


 function studentCheck(req, res, next) {
   const { role } = req.query;
   if  (role !== "student") {
     res.status(400).json({error:"only student"});
   }
   next();
 }
  

 app.get("/submissions", (req, res) => {
   res.json(submissions);
 });

app.get("/submissions/top", (req, res) => {
  const top = submissions.reduce((max, submission) => {
    return submission.notes > max.notes ? submission : max;
  });
  res.json(top);
});



app.get("/submissions/course/:course", (req, res) => {
const courseparam = req.params.course;
const course = submissions.filter((submission) => submission.course === courseparam);
  res.json(course);
});


app.get("/submissions/:id", (req , res) => {
    const idparam = parseInt(req.params.id);
    const id = submissions.filter((submission) => submission.id ===idparam);
res.json(id);
})

app.post("/submissions" ,studentCheck , upload.single("file") , (req , res) => {
  const {studentName , course } = req.body ;
  const newSubmittion = {
    id: submissions.length + 1,
    studentName,
    course,
    file : req.file ,
    notes : null,
    submittedAt : new Date(),
  }
  submissions.push(newSubmittion);
res.json(newSubmittion);


})
app.get("/submissions", studentCheck, (req, res) => {
  const mystud = req.query.student;
  const mynotes = notes.filter((note) => note.student === mystud);
  res.json(mynotes);
});

app.patch("/submissions/:id/grade",  teacherCheck ,(req, res) => {
  const id = parseInt(req.params.id);
  const submission = submissions.find((submission) => submission.id === id);
  })

//  app.post("/submissions", (req, res) => {
//    const newPost = {
//      id: posts.length + 1,
//      studentName: req.body.studentName,
//      note: req.body.note,
//      file: req.body.file,
//      course : req.body.course,
//      submittedAt : req.body.submittedAt 
//    };
//    posts.push(newPost);
//    res.status(201).json(newPost);
//  });

//   const upload = multer({ dest: "uploads/" });

// app.post("/upload", upload.single("file"), (req, res) => {
//   res.send("file uploaded successfully");
// });
// });

// app.get("/submissions/top", (req, res) => {
//   const top =submissions.reduce((max, post) => {
//     return submission.likes > max.likes ? post : max;
//   });
//   res.json(top);
// });

app.listen(3000, () => {
  console.log("server is running on http://localhost:3000/");
});