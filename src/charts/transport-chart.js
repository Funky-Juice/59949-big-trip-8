import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import {DATA} from '../data/data';

const transportCtx = document.querySelector(`.statistic__transport`).getContext(`2d`);

export default (points) => {
  if (!points) {
    return null;
  }
  const transportChart = new Chart(transportCtx, {
    plugins: [ChartDataLabels],
    type: `bar`,
    data: {
      labels: points.transport.labels,
      datasets: [{
        data: points.transport.data,
        backgroundColor: `#ffffff`,
        hoverBackgroundColor: `#ffffff`,
        barThickness: 44,
        minBarLength: 50,
        anchor: `start`,
      }],
    },
    options: {
      indexAxis: `y`,
      plugins: {
        datalabels: {
          font: {
            size: 13,
          },
          color: `#000000`,
          anchor: `end`,
          align: `start`,
          formatter: (val) => `${val}x`,
        },
        title: {
          display: true,
          text: `TRANSPORT`,
          color: `#000000`,
          font: {
            size: 23,
          },
          position: `left`,
        },
        legend: {
          display: false,
        },
        tooltip: {
          enabled: false,
        },
      },
      scales: {
        y: {
          ticks: {
            color: `#000000`,
            padding: 5,
            font: {
              size: 13,
            },
            callback(value) {
              const label = points.transport.labels[value];
              return `${DATA.ICONS[label]} ${label.toUpperCase()}`;
            },
          },
          grid: {
            display: false,
          },
          border: {
            display: false,
          },
        },
        x: {
          beginAtZero: true,
          ticks: {
            display: false,
          },
          grid: {
            display: false,
          },
          border: {
            display: false,
          },
        },
      },
    },
  });

  return transportChart;
};
