const express = require("express")
const router = express.Router();
const modelController = require("../controllers/modelController")
router.get("/profile", modelController.getModel)
router.get("/allmodel", modelController.getAllModel)
router.get("/moods/:search", modelController.filterMoods);
module.exports = router;