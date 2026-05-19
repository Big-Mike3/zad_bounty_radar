const express = require("express");
const router = express.Router();

const { getBounties } = require("../controllers/bountyController");

router.get("/bounties", getBounties);

module.exports = router;
