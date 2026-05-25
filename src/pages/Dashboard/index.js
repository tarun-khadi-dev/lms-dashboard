// import React, { useEffect, useState } from 'react';
// import { Container, Row, Col, Card, CardBody, Input } from 'reactstrap';
// import Breadcrumbs from '../../components/Common/Breadcrumb';
// import LatestTranaction from './Registration-list';

// // Charts
// import LanguagePieChart from './LanguagePieChart';
// import GradeStackedBarChart from './GradeStackedBarChart';
// import PerformanceAreaChart from './PerformanceAreaChart';

// // Helpers
// import { get } from '../../helpers/api_helper';
// import {
//   GET_USER_OVERVIEW_STATS,
//   GET_PERFORMANCE_ANALYTICS,
// } from '../../helpers/url_helper';

// const GET_DASHBOARD_STATS = '/user/dashboard-stats';

// const Dashboard = () => {
//   const currentYearStr = new Date().getFullYear().toString();

//   // Filter States
//   const [overviewFilter, setOverviewFilter] = useState('ALL');
//   const [selectedYear, setSelectedYear] = useState(currentYearStr);
//   const [selectedMonth, setSelectedMonth] = useState('ALL');

//   // Data States
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     curriculaCnt: 0,
//     curriculaList: '',
//     langCnt: 0,
//     langList: '',
//     currMonthName: '',
//     currMonthCount: 0,
//     growthPct: 0,
//   });

//   const [overviewData, setOverviewData] = useState({
//     languages: [],
//     gradesStacked: [],
//   });
//   const [performanceData, setPerformanceData] = useState([]);

//   // --- 1. Fetch Dynamic Stat Cards ---
//   const fetchDashboardStats = () => {
//     get(GET_DASHBOARD_STATS)
//       .then((res) => {
//         if (res) setStats(res);
//       })
//       .catch((err) => console.error('Stats Fetch Error:', err));
//   };

//   // --- 2. Fetch Registration Overview (Pie/Bar) ---
//   const fetchOverview = () => {
//     get(`${GET_USER_OVERVIEW_STATS}?filter=${overviewFilter}`)
//       .then((res) => {
//         if (res && !res.error) {
//           setOverviewData({
//             languages: res.languages || [],
//             gradesStacked: res.gradesStacked || [],
//           });
//         }
//       })
//       .catch((err) => console.error(err));
//   };

//   // --- 3. Fetch Performance Trend (Line) ---
//   const fetchPerformance = () => {
//     get(
//       `${GET_PERFORMANCE_ANALYTICS}?year=${selectedYear}&month=${selectedMonth}`
//     )
//       .then((res) => {
//         if (res && !res.error) setPerformanceData(res.performance || []);
//       })
//       .catch((err) => console.error(err));
//   };

//   // Dynamic Month Dropdown Logic
//   const getAvailableMonths = () => {
//     const currentMonthNum = new Date().getMonth() + 1;
//     const monthLimit = selectedYear === currentYearStr ? currentMonthNum : 12;
//     return Array.from({ length: monthLimit }, (_, i) => {
//       const monthNumber = (i + 1).toString().padStart(2, '0');
//       const monthName = new Date(2000, i, 1).toLocaleString('default', {
//         month: 'short',
//       });
//       return { val: monthNumber, name: monthName };
//     });
//   };

//   const dynamicMonths = getAvailableMonths();

//   useEffect(() => {
//     fetchDashboardStats();
//   }, []);
//   useEffect(() => {
//     fetchOverview();
//   }, [overviewFilter]);
//   useEffect(() => {
//     fetchPerformance();
//   }, [selectedYear, selectedMonth]);

//   return (
//     <div
//       className="page-content"
//       style={{ backgroundColor: '#f4f6f2', minHeight: '100vh' }}
//     >
//       <Container fluid>
//         <Breadcrumbs title="Konzeptes" breadcrumbItem="LMS Analytics" />

//         {/* ─── DYNAMIC STAT CARDS: mb-4 for proper bottom margin ─── */}
//         <Row className="mb-4">
//           {[
//             {
//               label: 'Total Users',
//               val: stats.totalUsers,
//               icon: '👥',
//               color: '#2e7d45',
//               bg: '#d4edda',
//               tag: `↑ ${stats.growthPct}% this month`,
//             },
//             {
//               label: 'Curricula Active',
//               val: stats.curriculaCnt,
//               icon: '📚',
//               color: '#b45a10',
//               bg: '#fdecd8',
//               tag: stats.curriculaList,
//             },
//             {
//               label: 'Languages',
//               val: stats.langCnt,
//               icon: '🌍',
//               color: '#1e8a7a',
//               bg: '#d0ede9',
//               tag: stats.langList,
//             },
//             {
//               label: `${stats.currMonthName} Registrations`,
//               val: stats.currMonthCount,
//               icon: '📈',
//               color: '#1a5faa',
//               bg: '#dbeafe',
//               tag: `↑ ${stats.growthPct}% vs last mo`,
//             },
//           ].map((item, key) => (
//             <Col md={3} key={key} className="mb-3 mb-md-0">
//               <Card
//                 className="border-0 shadow-sm overflow-hidden"
//                 style={{ borderRadius: '14px', height: '160px' }}
//               >
//                 <div
//                   style={{
//                     position: 'absolute',
//                     top: 0,
//                     left: 0,
//                     right: 0,
//                     height: '3px',
//                     backgroundColor: item.color,
//                   }}
//                 ></div>
//                 <CardBody style={{ padding: '18px 22px' }}>
//                   <div
//                     style={{
//                       width: '36px',
//                       height: '36px',
//                       borderRadius: '10px',
//                       backgroundColor: item.bg,
//                       color: item.color,
//                       fontSize: '16px',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       marginBottom: '12px',
//                     }}
//                   >
//                     {item.icon}
//                   </div>
//                   <h4
//                     style={{
//                       fontSize: '30px',
//                       fontWeight: '800',
//                       color: '#1a2518',
//                       letterSpacing: '-0.04em',
//                       lineHeight: '1',
//                       margin: '0',
//                     }}
//                   >
//                     {item.val}
//                   </h4>
//                   <div
//                     style={{
//                       fontFamily: "'JetBrains Mono', monospace",
//                       fontSize: '9px',
//                       color: '#8fa688',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.1em',
//                       marginTop: '4px',
//                     }}
//                   >
//                     {item.label}
//                   </div>
//                   <div
//                     style={{
//                       display: 'inline-flex',
//                       backgroundColor: item.bg,
//                       color: item.color,
//                       padding: '3px 10px',
//                       borderRadius: '100px',
//                       fontSize: '10px',
//                       fontWeight: '600',
//                       fontFamily: "'JetBrains Mono', monospace",
//                       marginTop: '10px',
//                       whiteSpace: 'nowrap',
//                     }}
//                   >
//                     {item.tag || '...'}
//                   </div>
//                 </CardBody>
//               </Card>
//             </Col>
//           ))}
//         </Row>

//         {/* ─── REGISTRATION OVERVIEW HEADER ─── */}
//         <div className="d-flex align-items-end justify-content-between mb-2 mt-3">
//           <div>
//             <h4
//               style={{
//                 fontSize: '16px',
//                 fontWeight: '800',
//                 color: '#1a2518',
//                 margin: 0,
//               }}
//             >
//               Registration Overview
//             </h4>
//             <p style={{ fontSize: '11px', color: '#8fa688', margin: 0 }}>
//               Consolidated language and grade analytics
//             </p>
//           </div>
//           <Input
//             type="select"
//             className="form-select w-auto rounded-pill border-light shadow-sm"
//             value={overviewFilter}
//             onChange={(e) => setOverviewFilter(e.target.value)}
//             style={{
//               fontSize: '11px',
//               fontWeight: '600',
//               paddingRight: '35px',
//               height: '30px',
//               cursor: 'pointer',
//             }}
//           >
//             <option value="ALL">All-Time Records</option>
//             <option value="MONTH">This Month</option>
//             <option value="YEAR">This Year</option>
//           </Input>
//         </div>

//         {/* ─── SEPARATE OVERVIEW CARDS ─── */}
//         <Row className="mb-3">
//           <Col xl="4">
//             <Card
//               className="border-0 shadow-sm h-100"
//               style={{ borderRadius: '14px' }}
//             >
//               <CardBody style={{ padding: '18px 20px 0px 20px' }}>
//                 <h5
//                   style={{
//                     fontSize: '14px',
//                     fontWeight: '800',
//                     color: '#1a2518',
//                     marginBottom: '12px',
//                   }}
//                 >
//                   User Languages
//                 </h5>
//                 <LanguagePieChart
//                   data={overviewData.languages}
//                   totalUsers={stats.totalUsers}
//                 />
//               </CardBody>
//             </Card>
//           </Col>
//           <Col xl="8">
//             <Card
//               className="border-0 shadow-sm h-100"
//               style={{ borderRadius: '14px' }}
//             >
//               <CardBody style={{ padding: '18px 20px 0px 20px' }}>
//                 <h5
//                   style={{
//                     fontSize: '14px',
//                     fontWeight: '800',
//                     color: '#1a2518',
//                     marginBottom: '12px',
//                   }}
//                 >
//                   Grade & Curriculum Distribution
//                 </h5>
//                 <GradeStackedBarChart data={overviewData.gradesStacked} />
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>

//         {/* ─── PERFORMANCE REPORT ─── */}
//         {/* <Card
//           className="border-0 shadow-sm mb-4"
//           style={{ borderRadius: '14px' }}
//         >
//           <CardBody style={{ padding: '24px' }}>
//             <div className="d-flex align-items-end justify-content-between mb-4">
//               <div>
//                 <h4
//                   style={{
//                     fontSize: '16px',
//                     fontWeight: '800',
//                     color: '#1a2518',
//                     margin: 0,
//                   }}
//                 >
//                   Registration Report
//                 </h4>
//                 <p
//                   style={{
//                     fontSize: '11px',
//                     color: '#8fa688',
//                     margin: '2px 0 0 0',
//                   }}
//                 >
//                   Monthly enrollment trend
//                 </p>
//               </div>
//               <div className="d-flex gap-2"> */}
//         {/* ─── PERFORMANCE REPORT ─── */}
//         <Card
//           className="border-0 shadow-sm mb-4"
//           style={{ borderRadius: '14px' }}
//         >
//           <CardBody style={{ padding: '24px' }}>
//             <div className="d-flex align-items-end justify-content-between mb-4">
//               <div>
//                 <h4
//                   style={{
//                     fontSize: '16px',
//                     fontWeight: '800',
//                     color: '#1a2518',
//                     margin: 0,
//                   }}
//                 >
//                   Registration Report
//                 </h4>

//                 {/* UPGRADED SUBTITLE HERE */}
//                 <p
//                   style={{
//                     fontSize: '11px',
//                     color: '#8fa688',
//                     margin: '2px 0 0 0',
//                   }}
//                 >
//                   Monthly enrollment trend ·{' '}
//                   {selectedYear === 'ALL' ? 'All-Time' : selectedYear}
//                 </p>
//               </div>
//               <div className="d-flex gap-2">
//                 {/* ... (Keep your existing dropdowns here) ... */}
//                 <Input
//                   type="select"
//                   className="form-select w-auto rounded-pill border-light shadow-sm"
//                   value={selectedYear}
//                   onChange={(e) => setSelectedYear(e.target.value)}
//                   style={{
//                     fontSize: '11px',
//                     fontFamily: "'JetBrains Mono', monospace",
//                     paddingRight: '30px',
//                     height: '32px',
//                   }}
//                 >
//                   <option value={currentYearStr}>{currentYearStr}</option>
//                   <option value={(parseInt(currentYearStr) - 1).toString()}>
//                     {parseInt(currentYearStr) - 1}
//                   </option>
//                 </Input>
//                 <Input
//                   type="select"
//                   className="form-select w-auto rounded-pill border-light shadow-sm"
//                   value={selectedMonth}
//                   onChange={(e) => setSelectedMonth(e.target.value)}
//                   style={{
//                     fontSize: '11px',
//                     fontFamily: "'JetBrains Mono', monospace",
//                     paddingRight: '30px',
//                     height: '32px',
//                   }}
//                 >
//                   <option value="ALL">All Months</option>
//                   {dynamicMonths.map((m) => (
//                     <option key={m.val} value={m.val}>
//                       {m.name}
//                     </option>
//                   ))}
//                 </Input>
//               </div>
//             </div>
//             <PerformanceAreaChart data={performanceData} />
//           </CardBody>
//         </Card>

//         <LatestTranaction />
//       </Container>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, CardBody, Input } from 'reactstrap';
import LatestTranaction from './Registration-list';

// Charts
import LanguagePieChart from './LanguagePieChart';
import GradeStackedBarChart from './GradeStackedBarChart';
import PerformanceAreaChart from './PerformanceAreaChart';

// Helpers
import { get } from '../../helpers/api_helper';
import {
  GET_USER_OVERVIEW_STATS,
  GET_PERFORMANCE_ANALYTICS,
} from '../../helpers/url_helper';

const GET_DASHBOARD_STATS = '/user/dashboard-stats';

const Dashboard = () => {
  const currentYearStr = new Date().getFullYear().toString();

  // Filter States
  const [overviewFilter, setOverviewFilter] = useState('ALL');
  const [selectedYear, setSelectedYear] = useState(currentYearStr);
  const [selectedMonth, setSelectedMonth] = useState('ALL');

  // Data States
  const [stats, setStats] = useState({
    totalUsers: 0,
    curriculaCnt: 0,
    curriculaList: '',
    langCnt: 0,
    langList: '',
    currMonthName: '',
    currMonthCount: 0,
    growthPct: 0,
  });

  const [overviewData, setOverviewData] = useState({
    languages: [],
    gradesStacked: [],
  });
  const [performanceData, setPerformanceData] = useState([]);

  // --- 1. Fetch Dynamic Stat Cards ---
  const fetchDashboardStats = () => {
    get(GET_DASHBOARD_STATS)
      .then((res) => {
        if (res) setStats(res);
      })
      .catch((err) => console.error('Stats Fetch Error:', err));
  };

  // --- 2. Fetch Registration Overview (Pie/Bar) ---
  const fetchOverview = () => {
    get(`${GET_USER_OVERVIEW_STATS}?filter=${overviewFilter}`)
      .then((res) => {
        if (res && !res.error) {
          setOverviewData({
            languages: res.languages || [],
            gradesStacked: res.gradesStacked || [],
          });
        }
      })
      .catch((err) => console.error(err));
  };

  // --- 3. Fetch Performance Trend (Line) ---
  const fetchPerformance = () => {
    get(
      `${GET_PERFORMANCE_ANALYTICS}?year=${selectedYear}&month=${selectedMonth}`
    )
      .then((res) => {
        if (res && !res.error) setPerformanceData(res.performance || []);
      })
      .catch((err) => console.error(err));
  };

  // Dynamic Month Dropdown Logic
  const getAvailableMonths = () => {
    const currentMonthNum = new Date().getMonth() + 1;
    const monthLimit = selectedYear === currentYearStr ? currentMonthNum : 12;
    return Array.from({ length: monthLimit }, (_, i) => {
      const monthNumber = (i + 1).toString().padStart(2, '0');
      const monthName = new Date(2000, i, 1).toLocaleString('default', {
        month: 'short',
      });
      return { val: monthNumber, name: monthName };
    });
  };

  const dynamicMonths = getAvailableMonths();

  useEffect(() => {
    fetchDashboardStats();
  }, []);
  useEffect(() => {
    fetchOverview();
  }, [overviewFilter]);
  useEffect(() => {
    fetchPerformance();
  }, [selectedYear, selectedMonth]);

  return (
    <div
      className="page-content"
      style={{ backgroundColor: '#f4f6f2', minHeight: '100vh' }}
    >
      <Container fluid>
        {/* REMOVED LOCAL BREADCRUMBS TO PREVENT DUPLICATION WITH HEADER */}

        {/* ─── DYNAMIC STAT CARDS: mb-4 for proper bottom margin ─── */}
        <Row className="mb-4 mt-2">
          {[
            {
              label: 'Total Users',
              val: stats.totalUsers,
              icon: '👥',
              color: '#2e7d45',
              bg: '#d4edda',
              tag: `↑ ${stats.growthPct}% this month`,
            },
            {
              label: 'Curricula Active',
              val: stats.curriculaCnt,
              icon: '📚',
              color: '#b45a10',
              bg: '#fdecd8',
              tag: stats.curriculaList,
            },
            {
              label: 'Languages',
              val: stats.langCnt,
              icon: '🌍',
              color: '#1e8a7a',
              bg: '#d0ede9',
              tag: stats.langList,
            },
            {
              label: `${stats.currMonthName} Registrations`,
              val: stats.currMonthCount,
              icon: '📈',
              color: '#1a5faa',
              bg: '#dbeafe',
              tag: `↑ ${stats.growthPct}% vs last mo`,
            },
          ].map((item, key) => (
            <Col md={3} key={key} className="mb-3 mb-md-0">
              <Card
                className="border-0 shadow-sm overflow-hidden"
                style={{ borderRadius: '14px', height: '160px' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    backgroundColor: item.color,
                  }}
                ></div>
                <CardBody style={{ padding: '18px 22px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      backgroundColor: item.bg,
                      color: item.color,
                      fontSize: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                    }}
                  >
                    {item.icon}
                  </div>
                  <h4
                    style={{
                      fontSize: '30px',
                      fontWeight: '800',
                      color: '#1a2518',
                      letterSpacing: '-0.04em',
                      lineHeight: '1',
                      margin: '0',
                    }}
                  >
                    {item.val}
                  </h4>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '9px',
                      color: '#8fa688',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      marginTop: '4px',
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      backgroundColor: item.bg,
                      color: item.color,
                      padding: '3px 10px',
                      borderRadius: '100px',
                      fontSize: '10px',
                      fontWeight: '600',
                      fontFamily: "'JetBrains Mono', monospace",
                      marginTop: '10px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.tag || '...'}
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>

        {/* ─── REGISTRATION OVERVIEW HEADER ─── */}
        <div className="d-flex align-items-end justify-content-between mb-2 mt-3">
          <div>
            <h4
              style={{
                fontSize: '16px',
                fontWeight: '800',
                color: '#1a2518',
                margin: 0,
              }}
            >
              Registration Overview
            </h4>
            <p style={{ fontSize: '11px', color: '#8fa688', margin: 0 }}>
              Consolidated language and grade analytics
            </p>
          </div>
          <Input
            type="select"
            className="form-select w-auto rounded-pill border-light shadow-sm"
            value={overviewFilter}
            onChange={(e) => setOverviewFilter(e.target.value)}
            style={{
              fontSize: '11px',
              fontWeight: '600',
              paddingRight: '35px',
              height: '30px',
              cursor: 'pointer',
            }}
          >
            <option value="ALL">All-Time Records</option>
            <option value="MONTH">This Month</option>
            <option value="YEAR">This Year</option>
          </Input>
        </div>

        {/* ─── SEPARATE OVERVIEW CARDS ─── */}
        <Row className="mb-3">
          <Col xl="4">
            <Card
              className="border-0 shadow-sm h-100"
              style={{ borderRadius: '14px' }}
            >
              <CardBody style={{ padding: '18px 20px 0px 20px' }}>
                <h5
                  style={{
                    fontSize: '14px',
                    fontWeight: '800',
                    color: '#1a2518',
                    marginBottom: '12px',
                  }}
                >
                  User Languages
                </h5>
                <LanguagePieChart
                  data={overviewData.languages}
                  totalUsers={stats.totalUsers}
                />
              </CardBody>
            </Card>
          </Col>
          <Col xl="8">
            <Card
              className="border-0 shadow-sm h-100"
              style={{ borderRadius: '14px' }}
            >
              <CardBody style={{ padding: '18px 20px 0px 20px' }}>
                <h5
                  style={{
                    fontSize: '14px',
                    fontWeight: '800',
                    color: '#1a2518',
                    marginBottom: '12px',
                  }}
                >
                  Grade & Curriculum Distribution
                </h5>
                <GradeStackedBarChart data={overviewData.gradesStacked} />
              </CardBody>
            </Card>
          </Col>
        </Row>

        {/* ─── PERFORMANCE REPORT ─── */}
        <Card
          className="border-0 shadow-sm mb-4"
          style={{ borderRadius: '14px' }}
        >
          <CardBody style={{ padding: '24px' }}>
            <div className="d-flex align-items-end justify-content-between mb-4">
              <div>
                <h4
                  style={{
                    fontSize: '16px',
                    fontWeight: '800',
                    color: '#1a2518',
                    margin: 0,
                  }}
                >
                  Registration Report
                </h4>

                <p
                  style={{
                    fontSize: '11px',
                    color: '#8fa688',
                    margin: '2px 0 0 0',
                  }}
                >
                  Monthly enrollment trend ·{' '}
                  {selectedYear === 'ALL' ? 'All-Time' : selectedYear}
                </p>
              </div>
              <div className="d-flex gap-2">
                <Input
                  type="select"
                  className="form-select w-auto rounded-pill border-light shadow-sm"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  style={{
                    fontSize: '11px',
                    fontFamily: "'JetBrains Mono', monospace",
                    paddingRight: '30px',
                    height: '32px',
                  }}
                >
                  <option value={currentYearStr}>{currentYearStr}</option>
                  <option value={(parseInt(currentYearStr) - 1).toString()}>
                    {parseInt(currentYearStr) - 1}
                  </option>
                </Input>
                <Input
                  type="select"
                  className="form-select w-auto rounded-pill border-light shadow-sm"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  style={{
                    fontSize: '11px',
                    fontFamily: "'JetBrains Mono', monospace",
                    paddingRight: '30px',
                    height: '32px',
                  }}
                >
                  <option value="ALL">All Months</option>
                  {dynamicMonths.map((m) => (
                    <option key={m.val} value={m.val}>
                      {m.name}
                    </option>
                  ))}
                </Input>
              </div>
            </div>
            <PerformanceAreaChart data={performanceData} />
          </CardBody>
        </Card>

        <LatestTranaction />
      </Container>
    </div>
  );
};

export default Dashboard;
