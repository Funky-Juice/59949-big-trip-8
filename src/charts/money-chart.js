import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import {DATA} from '../data/data';

const moneyCtx = document.querySelector(`.statistic__money`).getContext(`2d`);

export default (points) => {
  if (!points) {
    return null;
  }
  const moneyChart = new Chart(moneyCtx, {
    plugins: [ChartDataLabels],
    type: `bar`,
    data: {
      labels: points.money.labels,
      datasets: [{
        data: points.money.data,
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
          formatter: (val) => `€ ${val}`,
        },
        title: {
          display: true,
          text: `MONEY`,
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
              const label = points.money.labels[value];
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

  return moneyChart;
};
