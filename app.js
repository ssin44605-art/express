const express = require("express")
const app = express()
const model = require("./routes/model")
app.set("view engine" , "ejs")
app.use(express.static('public'))
app.use(model)
app.listen(3000,() =>{
    console.log("you are running on port 3000")
})