const models = require("../models/userModel");
exports.getModel = (req, res) => {
  const model = models[0];
  res.render("profile", { model });
};
exports.getAllModel = (req, res) => {
  res.render("allmodel", { models });
};

exports.filterMoods = (req , res) =>{
    const searchTerm = req.params.search 
     const filterMoods = models.filter((model) => model.mood.includes(searchTerm));
    res.render('allmodel' , { models :filterMoods
    });
};