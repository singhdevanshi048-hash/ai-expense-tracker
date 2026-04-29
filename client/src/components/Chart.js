import React from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";

function Chart({ data }) {
  const categoryData = {};

  data.forEach(t => {
    categoryData[t.category] =
      (categoryData[t.category] || 0) + t.amount;
  });

  const chartData = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData)
      }
    ]
  };

  return <Pie data={chartData} />;
}

export default Chart;