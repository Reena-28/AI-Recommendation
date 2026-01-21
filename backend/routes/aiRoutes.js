const express = require("express");
const { getAISuggestion } = require("../controllers/aiController");

const router = express.Router();

router.post("/suggest", getAISuggestion);

module.exports = router;
