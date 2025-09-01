'use client';

import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Box } from '@mui/material';
import { TrendTabChartType } from './SummaryTabChart';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

// Helper to get color by category
const getColorByCategory = (category: string) => {
  // Map all expected categories to consistent colors
  const map: Record<string, string> = {
    "Promoters' Holdings": '#622aff',
    'Public Holdings': '#ffa600',
    'Foreign Holdings': '#ff80cb',
    'Others': '#0fd6ff',
    "Promoters Holdings": '#622aff', // fallback for possible typo
    "Public Holdings:": '#ffa600',
    "Foreign Holdings:": '#ff80cb',
    "Others:": '#0fd6ff',
  };
  return map[category] || '#999';
};

/**
 * list: Array<{ date, category, percentage }>
 * or legacy: Array<{ date, bluePercentage, ... }>
 */

const TrendTabChart = ({ list }: { list: { date: string; category: string; percentage: string }[] }) => {
  // Extract all unique dates for x-axis labels, sorted
  const labels = [...new Set(list.map(item => item.date))].sort();

  // Extract all unique categories
  const categories = [...new Set(list.map(item => item.category))];

  console.log(labels);

  // Fallback for legacy structure (if no categories present)

  const commonStyle = {
    borderRadius: {
      topLeft: 4,
      topRight: 4,
      bottomLeft: 0,
      bottomRight: 0,
    },
    barThickness: 48,
    stack: 'stack1' as const,
  };

  // Deduplicate list by date + category
  const entryMap = new Map<string, TrendTabChartType>();

  list.forEach((item) => {
    const key = `${item.date}___${item.category}`;
    if (!entryMap.has(key)) {
      entryMap.set(key, item);
    }
  });

  const datasets = categories.map((category) => ({
    label: category,
    data: labels.map((date) => {
      const key = `${date}___${category}`;
      const entry = entryMap.get(key);
      return entry ? parseFloat(entry.percentage.replace('%', '').replace(',', '')) : 0;
    }),
    backgroundColor: getColorByCategory(category),
    ...commonStyle,
  }));


  console.log("Chart Input", list);
  // console.log("Labels", labels);
  // console.log("Categories", categories);

  const data: ChartData<'bar'> = {
    labels,
    datasets,
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y}%`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
            family: 'DRL Circular Book',
          },
        },
      },
      y: {
        stacked: true,
        position: 'right',
        min: 0,
        max: 100,
        ticks: {
          callback: (value: string | number) => `${value}%`,
          padding: 10,
          stepSize: 20,
        },
        grid: {
          color: '#e0e0e0',
        },
      },
    },
  };

  return (
    <Box
      sx={{
        width: { xs: "100%", lg: "80%" },
        height: { xs: "100%", lg: "100%" },
        maxWidth: { xs: "80%", lg: "80%" },
      }}
    >
      <Bar data={data} options={options} />
    </Box>
  );
};

export default TrendTabChart;