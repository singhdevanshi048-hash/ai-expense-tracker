import React, { useState } from "react";
import { addTransaction } from "../services/api";

function TransactionForm({ refresh }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const submit = async () => {
    if (!title || !amount) return alert("Fill all fields");

    await addTransaction({ title, amount: Number(amount) });

    setTitle("");
    setAmount("");
    refresh();
  };

  return (
    <div className="flex flex-col md:flex-row gap-4">

      <input
        className="p-3 rounded-xl bg-white/30 text-white placeholder-white outline-none"
        placeholder="Enter expense (e.g. pizza)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="p-3 rounded-xl bg-white/30 text-white placeholder-white outline-none"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button
        className="bg-white text-purple-600 px-6 rounded-xl font-semibold hover:scale-105 transition"
        onClick={submit}
      >
        Add
      </button>

    </div>
  );
}

export default TransactionForm;