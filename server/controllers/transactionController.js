const Transaction = require("../models/Transaction");
const categorize = require("../utils/categorize");

// Add transaction
exports.addTransaction = async (req, res) => {
  const { title, amount } = req.body;

  const category = categorize(title);

  const newTransaction = new Transaction({
    title,
    amount,
    category
  });

  await newTransaction.save();
  res.json(newTransaction);
};

// Get all
exports.getTransactions = async (req, res) => {
  const data = await Transaction.find();
  res.json(data);
};