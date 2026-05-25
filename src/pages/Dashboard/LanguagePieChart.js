// import React from 'react';
// import ReactApexChart from 'react-apexcharts';

// const LanguagePieChart = ({ data = [], totalUsers = 0 }) => {
//   const series = data.map((i) => i.count || 0);
//   const colors = ['#2e7d45', '#1a5faa', '#b45a10', '#b0304a', '#c9d6c4'];

//   const options = {
//     labels: data.map((i) => i.label || 'N/A'),
//     colors: colors,
//     stroke: { width: 2, colors: ['#ffffff'] },
//     legend: { show: false },
//     plotOptions: {
//       pie: {
//         donut: {
//           size: '84%',
//           labels: {
//             show: true,
//             total: {
//               show: true,
//               label: 'USERS',
//               fontSize: '8px',
//               fontFamily: 'JetBrains Mono',
//               color: '#8fa688',
//               formatter: () => totalUsers,
//             },
//             value: {
//               fontSize: '20px',
//               fontWeight: 800,
//               color: '#1a2518',
//               offsetY: -2,
//             },
//           },
//         },
//       },
//     },
//     dataLabels: { enabled: false },
//     chart: { sparkline: { enabled: true } },
//   };

//   return (
//     <div className="d-flex align-items-center" style={{ gap: '20px' }}>
//       {/* Reduced size to 130px */}
//       <div style={{ flex: '0 0 130px' }}>
//         <ReactApexChart
//           options={options}
//           series={series}
//           type="donut"
//           height={130}
//           width={130}
//         />
//       </div>
//       <div
//         style={{
//           flex: '1',
//           display: 'flex',
//           flexDirection: 'column',
//           gap: '5px',
//         }}
//       >
//         {data.map((item, idx) => (
//           <div
//             key={idx}
//             className="d-flex align-items-center justify-content-between"
//           >
//             <div
//               className="d-flex align-items-center gap-2"
//               style={{ fontSize: '11px', fontWeight: '600', color: '#4a5e45' }}
//             >
//               <div
//                 style={{
//                   width: '8px',
//                   height: '8px',
//                   borderRadius: '2px',
//                   backgroundColor: colors[idx % colors.length],
//                 }}
//               ></div>
//               {item.label}
//             </div>
//             <div
//               style={{
//                 fontFamily: 'JetBrains Mono',
//                 fontSize: '10px',
//                 color: '#8fa688',
//               }}
//             >
//               {totalUsers > 0 ? Math.round((item.count / totalUsers) * 100) : 0}
//               %
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default LanguagePieChart;

import React from 'react';
import ReactApexChart from 'react-apexcharts';

const LanguagePieChart = ({ data = [], totalUsers = 0 }) => {
  const series = data.map((i) => i.count || 0);
  const colors = ['#2e7d45', '#1a5faa', '#b45a10', '#b0304a', '#c9d6c4'];

  const options = {
    labels: data.map((i) => i.label || 'N/A'),
    colors: colors,
    stroke: { width: 2, colors: ['#ffffff'] },
    legend: { show: false },
    plotOptions: {
      pie: {
        donut: {
          size: '84%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'USERS',
              fontSize: '8px',
              fontFamily: 'JetBrains Mono',
              color: '#8fa688',
              formatter: () => totalUsers,
            },
            value: {
              fontSize: '20px',
              fontWeight: 800,
              color: '#1a2518',
              offsetY: -2,
            },
          },
        },
      },
    },
    dataLabels: { enabled: false },
    chart: { sparkline: { enabled: true } },
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center" // Centering horizontally
      style={{ gap: '25px', paddingTop: '35px' }}
    >
      {/* 1. CHART AREA */}
      <div style={{ flex: '0 0 130px' }}>
        <ReactApexChart
          options={options}
          series={series}
          type="donut"
          height={130}
          width={130}
        />
      </div>

      {/* 2. LEGEND AREA */}
      <div
        style={{
          flex: '0 1 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          minWidth: '120px',
        }}
      >
        {data.map((item, idx) => (
          <div
            key={idx}
            className="d-flex align-items-center justify-content-between"
          >
            <div
              className="d-flex align-items-center gap-2"
              style={{ fontSize: '11px', fontWeight: '600', color: '#4a5e45' }}
            >
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '2px',
                  backgroundColor: colors[idx % colors.length],
                }}
              ></div>
              {item.label}
            </div>
            <div
              style={{
                fontFamily: 'JetBrains Mono',
                fontSize: '10px',
                color: '#8fa688',
              }}
            >
              {totalUsers > 0 ? Math.round((item.count / totalUsers) * 100) : 0}
              %
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguagePieChart;
