import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ data, title, colors }) => {
  const defaultColors = ['#007bff', '#dc3545', '#28a745', '#ffc107', '#17a2b8'];

  const chartData = {
    labels: data ? Object.keys(data) : [],
    datasets: [
      {
        data: data ? Object.values(data) : [],
        backgroundColor: colors || defaultColors,
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { font: { size: 13 } },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = ((ctx.parsed / total) * 100).toFixed(1);
            return `${ctx.label}: ${ctx.parsed} (${pct}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="chart-container">
      {title && <h5 className="chart-title">{title}</h5>}
      {data && Object.keys(data).length > 0 ? (
        <Pie data={chartData} options={options} />
      ) : (
        <p className="text-muted text-center">Aucune donnée</p>
      )}
    </div>
  );
};

export default PieChart;
