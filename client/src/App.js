import React, { useEffect, useState } from "react";
import { getTransactions } from "./services/api";
import TransactionForm from "./components/TransactionForm";
import Chart from "./components/Chart";

function App() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await getTransactions();
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const total = data.reduce((s, t) => s + t.amount, 0);

  const food = data
    .filter(t => t.category === "Food")
    .reduce((s, t) => s + t.amount, 0);

  const travel = data
    .filter(t => t.category === "Travel")
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">

      <h1 className="text-4xl font-bold text-white mb-8">
        💰 AI Expense Dashboard
      </h1>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="backdrop-blur-lg bg-white/20 p-6 rounded-2xl shadow-lg text-white">
          <h2 className="text-lg">Total</h2>
          <p className="text-2xl font-bold">₹{total}</p>
        </div>

        <div className="backdrop-blur-lg bg-white/20 p-6 rounded-2xl shadow-lg text-white">
          <h2 className="text-lg">Food</h2>
          <p className="text-2xl font-bold">₹{food}</p>
        </div>

        <div className="backdrop-blur-lg bg-white/20 p-6 rounded-2xl shadow-lg text-white">
          <h2 className="text-lg">Travel</h2>
          <p className="text-2xl font-bold">₹{travel}</p>
        </div>

      </div>

      {/* Form */}
      <div className="backdrop-blur-lg bg-white/20 p-6 rounded-2xl shadow-lg mb-8">
        <TransactionForm refresh={load} />
      </div>

      {/* Chart */}
      <div className="backdrop-blur-lg bg-white/20 p-6 rounded-2xl shadow-lg text-white">
        <h2 className="mb-4 text-xl">📊 Analytics</h2>
        {data.length === 0 ? (
          <p>Add expenses to see analytics</p>
        ) : (
          <Chart data={data} />
        )}
      </div>

    </div>
  );
}

export default App;