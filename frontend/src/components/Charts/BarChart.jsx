import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = ({ data, title, label, color }) => {
  const defaultColor = '#007bff';

  const chartData = {
    labels: data ? data.map((item) => item.nom) : [],
    datasets: [
      {
        label: label || 'Nombre',
        data: data ? data.map((item) => item.count) : [],
        backgroundColor: color || defaultColor,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y} bénéficiaire(s)`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1, font: { size: 12 } },
      },
      x: {
        ticks: { font: { size: 11 } },
      },
    },
  };

  return (
    <div className="chart-container">
      {title && <h5 className="chart-title">{title}</h5>}
      {data && data.length > 0 ? (
        <Bar data={chartData} options={options} />
      ) : (
        <p className="text-muted text-center">Aucune donnée</p>
      )}
    </div>
  );
};

export default BarChart;
