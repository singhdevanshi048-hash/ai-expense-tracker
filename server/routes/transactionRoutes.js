const express = require("express");
const router = express.Router();
const {
  addTransaction,
  getTransactions
} = require("../controllers/transactionController");

router.post("/add", addTransaction);
router.get("/all", getTransactions);

module.exports = router;