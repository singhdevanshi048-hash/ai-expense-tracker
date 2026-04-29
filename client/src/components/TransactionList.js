import React from "react";

function TransactionList({ data }) {
  return (
    <ul>
      {data.map((t, i) => (
        <li key={i}>
          {t.title} - ₹{t.amount} ({t.category})
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;