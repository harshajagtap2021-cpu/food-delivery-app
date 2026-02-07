"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

// register chart elements
ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const UserLineChart = ({ data }) => {
  const chartData = {
    labels: data.map((u) => u.userName),
    datasets: [
      {
        label: "Total Orders",
        data: data.map((u) => u.totalOrders),
        borderColor: "#2563eb",
        backgroundColor: "#93c5fd",
        tension: 0.4, // smooth curve
        fill: false,
        pointRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return <Line data={chartData} options={options} />;
};

export default UserLineChart;
