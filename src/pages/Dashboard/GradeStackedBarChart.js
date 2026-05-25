// // // // import React from 'react';
// // // // import ReactApexChart from 'react-apexcharts';

// // // // const GradeStackedBarChart = ({ data = [] }) => {
// // // //   const allGrades = [
// // // //     ...new Set(data.flatMap((c) => c.data.map((g) => g.grade))),
// // // //   ];

// // // //   const series = data.map((curr) => ({
// // // //     name: curr.curriculum,
// // // //     data: allGrades.map((gName) => {
// // // //       const found = curr.data.find((d) => d.grade === gName);
// // // //       return found ? found.count : 0;
// // // //     }),
// // // //   }));

// // // //   const options = {
// // // //     chart: {
// // // //       stacked: true,
// // // //       toolbar: { show: false },
// // // //       zoom: { enabled: false },
// // // //     },
// // // //     plotOptions: {
// // // //       bar: {
// // // //         horizontal: false,
// // // //         columnWidth: '22%',
// // // //         borderRadius: 6,
// // // //         dataLabels: { total: { enabled: true, style: { fontWeight: 800 } } },
// // // //       },
// // // //     },
// // // //     xaxis: {
// // // //       categories: allGrades,
// // // //       axisBorder: { show: false },
// // // //       labels: { style: { colors: '#74788d', fontWeight: 500 } },
// // // //     },
// // // //     yaxis: { labels: { style: { colors: '#74788d' } } },
// // // //     colors: ['#34c38f', '#556ee6', '#f1b44c', '#f46a6a'],
// // // //     legend: {
// // // //       position: 'top',
// // // //       horizontalAlign: 'right',
// // // //       markers: { radius: 12 },
// // // //     },
// // // //     grid: { borderColor: '#f1f1f1', strokeDashArray: 4 },
// // // //     dataLabels: { enabled: false },
// // // //   };

// // // //   return (
// // // //     <div>
// // // //       {data.length > 0 ? (
// // // //         <ReactApexChart
// // // //           options={options}
// // // //           series={series}
// // // //           type="bar"
// // // //           height={300}
// // // //         />
// // // //       ) : (
// // // //         <div className="text-center py-5 text-muted">No grade data found</div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default GradeStackedBarChart;

// // // import React from 'react';
// // // import ReactApexChart from 'react-apexcharts';

// // // const GradeStackedBarChart = ({ data = [] }) => {
// // //   const allGrades = [
// // //     ...new Set(data.flatMap((c) => c.data.map((g) => g.grade))),
// // //   ];
// // //   const series = data.map((curr) => ({
// // //     name: curr.curriculum,
// // //     data: allGrades.map((gName) => {
// // //       const found = curr.data.find((d) => d.grade === gName);
// // //       return found ? found.count : 0;
// // //     }),
// // //   }));

// // //   const options = {
// // //     chart: {
// // //       stacked: true,
// // //       toolbar: { show: false },
// // //       zoom: { enabled: false },
// // //     },
// // //     plotOptions: {
// // //       bar: { horizontal: false, columnWidth: '24%', borderRadius: 4 },
// // //     },
// // //     xaxis: {
// // //       categories: allGrades.map((g) =>
// // //         g.replace('Primary', 'P').replace('Secondary', 'S')
// // //       ),
// // //       axisBorder: { show: false },
// // //       labels: {
// // //         style: {
// // //           colors: '#8fa688',
// // //           fontSize: '9px',
// // //           fontFamily: 'JetBrains Mono',
// // //         },
// // //       },
// // //     },
// // //     yaxis: { labels: { style: { colors: '#8fa688', fontSize: '10px' } } },
// // //     colors: ['#2e7d45', '#1a5faa', '#1e8a7a', '#b45a10'],
// // //     legend: {
// // //       position: 'bottom',
// // //       horizontalAlign: 'center',
// // //       fontSize: '10px',
// // //       fontFamily: 'JetBrains Mono',
// // //       markers: { radius: 3 },
// // //     },
// // //     grid: { borderColor: '#e2e8de', strokeDashArray: 4 },
// // //     dataLabels: { enabled: false },
// // //   };

// // //   return (
// // //     <div style={{ minHeight: '220px' }}>
// // //       <ReactApexChart
// // //         options={options}
// // //         series={series}
// // //         type="bar"
// // //         height={220}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // export default GradeStackedBarChart;

// // import React from 'react';
// // import ReactApexChart from 'react-apexcharts';

// // const GradeStackedBarChart = ({ data = [] }) => {
// //   const allGrades = [
// //     ...new Set(data.flatMap((c) => c.data.map((g) => g.grade))),
// //   ];
// //   const options = {
// //     chart: { stacked: true, toolbar: { show: false } },
// //     plotOptions: { bar: { columnWidth: '24%', borderRadius: 4 } },
// //     colors: ['#2e7d45', '#1a5faa', '#1e8a7a', '#b45a10'],
// //     xaxis: {
// //       categories: allGrades.map((g) =>
// //         g
// //           .replace('Primary', 'P')
// //           .replace('Secondary', 'S')
// //           .replace('A Level', 'AL')
// //       ),
// //       labels: {
// //         style: {
// //           colors: '#8fa688',
// //           fontSize: '9px',
// //           fontFamily: 'JetBrains Mono',
// //         },
// //       },
// //     },
// //     grid: { borderColor: '#e2e8de', strokeDashArray: 4 },
// //     dataLabels: { enabled: false },
// //     legend: { position: 'bottom', markers: { radius: 3 } },
// //   };

// //   return (
// //     <ReactApexChart
// //       options={options}
// //       series={data.map((curr) => ({
// //         name: curr.curriculum,
// //         data: allGrades.map(
// //           (gName) => curr.data.find((d) => d.grade === gName)?.count || 0
// //         ),
// //       }))}
// //       type="bar"
// //       height={220}
// //     />
// //   );
// // };

// // export default GradeStackedBarChart;

// import React from 'react';
// import ReactApexChart from 'react-apexcharts';

// const GradeStackedBarChart = ({ data = [] }) => {
//   const allGrades = [
//     ...new Set(data.flatMap((c) => c.data.map((g) => g.grade))),
//   ];
//   const colors = ['#2e7d45', '#1a5faa', '#1e8a7a', '#b45a10'];

//   const options = {
//     chart: {
//       stacked: true,
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     plotOptions: {
//       bar: {
//         horizontal: false,
//         columnWidth: '22%',
//         borderRadius: 0, // Removed border radius per your request
//       },
//     },
//     xaxis: {
//       categories: allGrades.map((g) =>
//         g
//           .replace('Primary', 'P')
//           .replace('Secondary', 'S')
//           .replace('A Level', 'AL')
//       ),
//       axisBorder: { show: false },
//       labels: {
//         style: {
//           colors: '#8fa688',
//           fontSize: '9px',
//           fontFamily: 'JetBrains Mono',
//         },
//       },
//     },
//     yaxis: { labels: { style: { colors: '#8fa688', fontSize: '10px' } } },
//     colors: colors,
//     legend: {
//       position: 'bottom',
//       horizontalAlign: 'center',
//       fontSize: '10px',
//       fontFamily: 'JetBrains Mono',
//       markers: { radius: 3 },
//     },
//     grid: { borderColor: '#e2e8de', strokeDashArray: 4 },
//     dataLabels: { enabled: false },
//   };

//   const series = data.map((curr) => ({
//     name: curr.curriculum,
//     data: allGrades.map(
//       (gName) => curr.data.find((d) => d.grade === gName)?.count || 0
//     ),
//   }));

//   return (
//     <div style={{ minHeight: '220px' }}>
//       <ReactApexChart
//         options={options}
//         series={series}
//         type="bar"
//         height={220}
//       />
//     </div>
//   );
// };

// export default GradeStackedBarChart;

import React from 'react';
import ReactApexChart from 'react-apexcharts';

const GradeStackedBarChart = ({ data = [] }) => {
  const allGrades = [
    ...new Set(data.flatMap((c) => c.data.map((g) => g.grade))),
  ];
  const colors = ['#2e7d45', '#1a5faa', '#1e8a7a', '#b45a10'];

  const options = {
    chart: {
      stacked: true,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    plotOptions: {
      bar: { horizontal: false, columnWidth: '22%', borderRadius: 0 },
    },
    xaxis: {
      categories: allGrades.map((g) =>
        g
          .replace('Primary', 'P')
          .replace('Secondary', 'S')
          .replace('A Level', 'AL')
      ),
      axisBorder: { show: false },
      labels: {
        style: {
          colors: '#8fa688',
          fontSize: '9px',
          fontFamily: 'JetBrains Mono',
        },
      },
    },
    yaxis: { labels: { style: { colors: '#8fa688', fontSize: '10px' } } },
    colors: colors,
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
      fontSize: '10px',
      fontFamily: 'JetBrains Mono',
      markers: { radius: 3 },
    },
    grid: { borderColor: '#e2e8de', strokeDashArray: 4 },
    dataLabels: { enabled: false },
  };

  const series = data.map((curr) => ({
    name: curr.curriculum,
    data: allGrades.map(
      (gName) => curr.data.find((d) => d.grade === gName)?.count || 0
    ),
  }));

  return (
    <ReactApexChart options={options} series={series} type="bar" height={180} />
  );
};

export default GradeStackedBarChart;
