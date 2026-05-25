// // import React from 'react';
// // import ReactApexChart from 'react-apexcharts';

// // const PerformanceAreaChart = ({ data = [] }) => {
// //   const categories = data.map((d) => d.label);
// //   const series = [{ name: 'Registrations', data: data.map((d) => d.count) }];

// //   const options = {
// //     chart: {
// //       toolbar: {
// //         show: true,
// //         tools: {
// //           download: true,
// //           selection: false,
// //           zoom: false,
// //           zoomin: false,
// //           zoomout: false,
// //           pan: false,
// //         },
// //       },
// //       zoom: { enabled: false },
// //     },
// //     dataLabels: { enabled: false },
// //     stroke: { curve: 'smooth', width: 4, lineCap: 'round' },
// //     colors: ['#34c38f'],
// //     xaxis: {
// //       categories: categories,
// //       axisBorder: { show: false },
// //       axisTicks: { show: false },
// //       labels: { style: { colors: '#74788d' } },
// //     },
// //     yaxis: { labels: { style: { colors: '#74788d' } } },
// //     fill: {
// //       type: 'gradient',
// //       gradient: {
// //         shadeIntensity: 1,
// //         inverseColors: false,
// //         opacityFrom: 0.45,
// //         opacityTo: 0.05,
// //         stops: [20, 100],
// //       },
// //     },
// //     grid: { borderColor: '#f1f1f1', strokeDashArray: 3 },
// //     markers: {
// //       size: 6,
// //       colors: ['#34c38f'],
// //       strokeColors: '#fff',
// //       strokeWidth: 3,
// //       hover: { size: 8 },
// //     },
// //     tooltip: {
// //       theme: 'light',
// //       x: { show: true },
// //       y: { formatter: (val) => val + ' Students' },
// //     },
// //   };

// //   return (
// //     <div style={{ width: '100%' }}>
// //       {/* This style block forces the ApexCharts download menu
// //         to keep text on one line without wrapping
// //       */}
// //       <style>
// //         {`
// //           .apexcharts-menu {
// //             min-width: 130px !important;
// //           }
// //           .apexcharts-menu-item {
// //             white-space: nowrap !important;
// //           }
// //         `}
// //       </style>

// //       {data && data.length > 0 ? (
// //         <ReactApexChart
// //           options={options}
// //           series={series}
// //           type="area"
// //           height={350}
// //         />
// //       ) : (
// //         <div className="text-center py-5 text-muted">
// //           <i className="bx bx-analyse display-4 text-primary opacity-25 mb-2"></i>
// //           <p>No registration performance data available for this selection.</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default PerformanceAreaChart;

// import React from 'react';
// import ReactApexChart from 'react-apexcharts';

// const PerformanceAreaChart = ({ data = [] }) => {
//   // Ensure labels are uppercase like the demo (e.g., JAN, FEB)
//   const categories = data.map((d) => (d.label || '').toUpperCase());
//   const series = [
//     { name: 'Registrations', data: data.map((d) => d.count || 0) },
//   ];

//   const options = {
//     chart: {
//       toolbar: { show: false }, // Removes the hamburger menu
//       zoom: { enabled: false },
//       fontFamily: "'JetBrains Mono', monospace",
//     },
//     dataLabels: { enabled: false },
//     stroke: {
//       curve: 'smooth',
//       width: 2.5, // Thinner, sharper line like the demo
//       colors: ['#2e7d45'], // Dark forest green
//     },
//     colors: ['#2e7d45'],
//     xaxis: {
//       categories: categories,
//       axisBorder: { show: false },
//       axisTicks: { show: false },
//       labels: {
//         style: {
//           colors: '#8fa688',
//           fontSize: '10px',
//           fontWeight: 600,
//         },
//         offsetY: 2,
//       },
//     },
//     yaxis: {
//       labels: {
//         style: {
//           colors: '#8fa688',
//           fontSize: '10px',
//           fontWeight: 500,
//         },
//         formatter: (val) => Math.round(val), // Prevent decimals
//       },
//     },
//     fill: {
//       type: 'gradient',
//       gradient: {
//         shadeIntensity: 1,
//         inverseColors: false,
//         opacityFrom: 0.15, // Very subtle green fade
//         opacityTo: 0.0,
//         stops: [0, 100],
//       },
//     },
//     grid: {
//       borderColor: '#e2e8de',
//       strokeDashArray: 0, // Solid lines instead of dashed
//       xaxis: { lines: { show: false } },
//       yaxis: { lines: { show: true } },
//       padding: { top: 0, right: 10, bottom: 0, left: 10 },
//     },
//     markers: {
//       size: 5,
//       colors: ['#ffffff'], // Hollow white center
//       strokeColors: '#2e7d45', // Green border
//       strokeWidth: 2.5,
//       hover: { size: 7 },
//     },
//     tooltip: {
//       theme: 'light',
//       x: { show: true },
//       y: { formatter: (val) => val + ' Registrations' },
//       marker: { show: false },
//     },
//   };

//   return (
//     <div style={{ width: '100%' }}>
//       {data && data.length > 0 ? (
//         <ReactApexChart
//           options={options}
//           series={series}
//           type="area"
//           height={280} // Reduced height to match the compact demo look
//         />
//       ) : (
//         <div
//           className="text-center py-5 text-muted"
//           style={{ fontFamily: "'JetBrains Mono', monospace" }}
//         >
//           <i
//             className="bx bx-analyse display-4 opacity-25 mb-2"
//             style={{ color: '#2e7d45' }}
//           ></i>
//           <p>No registration data available.</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PerformanceAreaChart;

import React from 'react';
import ReactApexChart from 'react-apexcharts';

const PerformanceAreaChart = ({ data = [] }) => {
  // Ensure labels are uppercase like the demo (e.g., JAN, FEB)
  const categories = data.map((d) => (d.label || '').toUpperCase());
  const series = [
    { name: 'Registrations', data: data.map((d) => d.count || 0) },
  ];

  const options = {
    chart: {
      toolbar: { show: false }, // Removes the hamburger menu
      zoom: { enabled: false },
      fontFamily: "'JetBrains Mono', monospace",
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: 2.5, // Thinner, sharper line like the demo
      colors: ['#2e7d45'], // Dark forest green
    },
    colors: ['#2e7d45'],
    xaxis: {
      categories: categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: '#8fa688',
          fontSize: '10px',
          fontWeight: 600,
        },
        offsetY: 2,
      },
    },
    yaxis: {
      tickAmount: 4, // Forces the chart to draw exactly 4 horizontal grid lines
      labels: {
        style: {
          colors: '#8fa688',
          fontSize: '10px',
          fontWeight: 500,
        },
        formatter: (val) => Math.round(val), // Prevent decimals
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        inverseColors: false,
        opacityFrom: 0.15, // Very subtle green fade
        opacityTo: 0.0,
        stops: [0, 100],
      },
    },
    grid: {
      show: true, // EXPLICITLY SHOW GRID
      borderColor: '#e2e8de', // Match the light border color from the demo
      strokeDashArray: 0, // Solid lines instead of dashed
      position: 'back',
      xaxis: { lines: { show: false } }, // Hide vertical lines
      yaxis: { lines: { show: true } }, // Show horizontal lines
      padding: { top: 0, right: 10, bottom: 0, left: 10 },
    },
    markers: {
      size: 5,
      colors: ['#ffffff'], // Hollow white center
      strokeColors: '#2e7d45', // Green border
      strokeWidth: 2.5,
      hover: { size: 7 },
    },
    tooltip: {
      theme: 'light',
      x: { show: true },
      y: { formatter: (val) => val + ' Registrations' },
      marker: { show: false },
    },
  };

  return (
    <div style={{ width: '100%' }}>
      {data && data.length > 0 ? (
        <ReactApexChart
          options={options}
          series={series}
          type="area"
          height={280}
        />
      ) : (
        <div
          className="text-center py-5 text-muted"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          <i
            className="bx bx-analyse display-4 opacity-25 mb-2"
            style={{ color: '#2e7d45' }}
          ></i>
          <p>No registration data available.</p>
        </div>
      )}
    </div>
  );
};

export default PerformanceAreaChart;
