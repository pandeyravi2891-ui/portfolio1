const express = require("express");
const router = express.Router();

const { User } = require("../controllers/user");
const { getTotalSolved } = require("../controllers/leetcode");
const { getGfgTotalSolved } = require("../controllers/geeksforgeeks");

router.post("/user", User);
router.get("/leetcode", getTotalSolved);
router.get("/leetcode/:username", getTotalSolved);
router.get("/geeksforgeeks", getGfgTotalSolved);
router.get("/geeksforgeeks/:username", getGfgTotalSolved);

module.exports = router;