// import React, { useEffect, useState } from 'react';
// import {
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardTitle,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Spinner,
//   Badge,
// } from 'reactstrap';
// import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
// import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
// import { Link } from 'react-router-dom';
// import Breadcrumbs from '../../components/Common/Breadcrumb';

// // ✅ IMPORT YOUR DYNAMIC API HELPERS
// import { get } from '../../helpers/api_helper';
// import {
//   GET_USER_PERFORMANCE_ACTIVITY,
//   GET_USER_ANALYTICS_ACTIVITTY,
// } from '../../helpers/url_helper';

// const ResponsiveTables = () => {
//   document.title = 'Performance | Konzeptes';

//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [modal, setModal] = useState(false);
//   const [analyticsData, setAnalyticsData] = useState([]);
//   const [modalLoading, setModalLoading] = useState(false);

//   // Fetch main table data
//   useEffect(() => {
//     // ✅ DYNAMIC GET FOR PERFORMANCE TABLE
//     get(GET_USER_PERFORMANCE_ACTIVITY)
//       .then((data) => {
//         setRows(data.items || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error('API Error:', err);
//         setLoading(false);
//       });
//   }, []);

//   const toggle = () => {
//     setModal(!modal);
//     if (modal) setAnalyticsData([]);
//   };

//   const handleReviewClick = async (user) => {
//     setModal(true);
//     setModalLoading(true);
//     try {
//       // ✅ DYNAMIC GET FOR MODAL ANALYTICS (Appending the user ID to the path)
//       const data = await get(
//         `${GET_USER_ANALYTICS_ACTIVITTY}/${user.user_seq_id}`
//       );

//       setAnalyticsData(data.items || []);
//     } catch (error) {
//       console.error('Analytics API Error:', error);
//     } finally {
//       setModalLoading(false);
//     }
//   };

//   // Dynamic Stat Card Helper
//   const RenderStatCard = (item) => (
//     <Col md={12} className="mb-3" key={item.category_name}>
//       <Card className="border shadow-none bg-light">
//         <CardBody className="p-3">
//           <CardTitle tag="h6" className="text-dark mb-3 fw-bold text-uppercase">
//             {item.category_name}
//           </CardTitle>
//           <Row className="text-center g-2">
//             <Col xs={3}>
//               <p className="text-muted mb-1 font-size-12 fw-medium">
//                 Attempted
//               </p>
//               <div className="bg-white border rounded py-2 shadow-sm">
//                 <h5 className="font-size-14 mb-0 fw-bold">
//                   {item.attempted || 0}
//                 </h5>
//               </div>
//             </Col>
//             <Col xs={3}>
//               <p className="text-muted mb-1 font-size-12 fw-medium">Total</p>
//               <div className="bg-white border rounded py-2 shadow-sm">
//                 <h5 className="font-size-14 mb-0 fw-bold">{item.total || 0}</h5>
//               </div>
//             </Col>
//             <Col xs={3}>
//               <p className="text-muted mb-1 font-size-12 fw-medium">Score</p>
//               <div className="bg-white border rounded py-2 shadow-sm">
//                 <h5 className="font-size-14 mb-0 fw-bold text-dark">
//                   {item.score || 0}
//                 </h5>
//               </div>
//             </Col>
//             <Col xs={3}>
//               <p className="text-muted mb-1 font-size-12 fw-medium">Progress</p>
//               <div className="bg-white border rounded py-2 shadow-sm d-flex align-items-center justify-content-center">
//                 <Badge
//                   color={item.theme_color || 'primary'}
//                   className="font-size-12"
//                 >
//                   {item.percentage || 0}%
//                 </Badge>
//               </div>
//             </Col>
//           </Row>
//         </CardBody>
//       </Card>
//     </Col>
//   );

//   return (
//     <div className="page-content">
//       <div className="container-fluid">
//         <Breadcrumbs title="Tables" breadcrumbItem="Performance" />

//         <Row>
//           <Col>
//             <Card>
//               <CardBody>
//                 <CardTitle className="mb-4">User Exam Performance</CardTitle>
//                 {loading ? (
//                   <div className="text-center">
//                     <Spinner color="primary" />
//                   </div>
//                 ) : (
//                   <div className="table-responsive">
//                     <Table className="table table-striped table-bordered align-middle">
//                       <Thead className="table-light">
//                         <Tr>
//                           <Th>User ID</Th>
//                           <Th>User Name</Th>
//                           <Th>Email</Th>
//                           <Th>Attempted </Th>
//                           <Th>Total </Th>
//                           <Th className="text-center">Action</Th>
//                         </Tr>
//                       </Thead>
//                       <Tbody>
//                         {rows.length === 0 ? (
//                           <Tr>
//                             <Td colSpan="6" className="text-center">
//                               No Data Found
//                             </Td>
//                           </Tr>
//                         ) : (
//                           rows.map((row) => (
//                             <Tr key={row.user_seq_id}>
//                               <Td className="fw-bold text-muted">
//                                 {row.user_seq_id}
//                               </Td>
//                               <Td>{row.user_name}</Td>
//                               <Td>{row.email}</Td>
//                               <Td>{row.attempted_exercise}</Td>
//                               <Td>{row.total_exercise}</Td>
//                               <Td className="text-center">
//                                 <Link
//                                   to="#"
//                                   className="text-primary border p-1 rounded d-inline-block"
//                                   style={{
//                                     borderColor: '#ced4da',
//                                     lineHeight: '1',
//                                   }}
//                                   onClick={() => handleReviewClick(row)}
//                                 >
//                                   <i className="mdi mdi-eye font-size-18" />
//                                 </Link>
//                               </Td>
//                             </Tr>
//                           ))
//                         )}
//                       </Tbody>
//                     </Table>
//                   </div>
//                 )}
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>

//         {/* DYNAMIC ANALYTICS MODAL */}
//         <Modal
//           isOpen={modal}
//           toggle={toggle}
//           centered={false}
//           size="lg"
//           className="mt-5"
//         >
//           <ModalHeader toggle={toggle}>Performance Analytics</ModalHeader>
//           <ModalBody>
//             {modalLoading ? (
//               <div className="text-center p-5">
//                 <Spinner color="primary" />
//               </div>
//             ) : analyticsData.length > 0 ? (
//               <Row>
//                 {/* This is the magic part:
//                   It loops through whatever categories the API sends.
//                 */}
//                 {analyticsData.map((item) => RenderStatCard(item))}
//               </Row>
//             ) : (
//               <div className="text-center p-4">
//                 No analytics found for this user.
//               </div>
//             )}
//           </ModalBody>
//         </Modal>
//       </div>
//     </div>
//   );
// };

// export default ResponsiveTables;

import React, { useEffect, useState } from 'react';
import {
  Row,
  Col,
  Card,
  CardBody,
  Modal,
  ModalHeader,
  ModalBody,
  Table,
} from 'reactstrap';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/Common/Breadcrumb';

import { get } from '../../helpers/api_helper';
import {
  GET_USER_PERFORMANCE_ACTIVITY,
  GET_USER_ANALYTICS_ACTIVITTY,
} from '../../helpers/url_helper';

const ResponsiveTables = () => {
  document.title = 'Performance | Konzeptes';

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [modalLoading, setModalLoading] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    get(GET_USER_PERFORMANCE_ACTIVITY)
      .then((data) => {
        setRows(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('API Error:', err);
        setLoading(false);
      });
  }, []);

  const toggle = () => {
    setModal(!modal);
    if (modal) setAnalyticsData([]);
  };

  const handleReviewClick = async (user) => {
    setModal(true);
    setModalLoading(true);
    try {
      const data = await get(
        `${GET_USER_ANALYTICS_ACTIVITTY}/${user.user_seq_id}`
      );
      setAnalyticsData(data.items || []);
    } catch (error) {
      console.error('Analytics API Error:', error);
    } finally {
      setModalLoading(false);
    }
  };

  // Filter + paginate
  const filteredRows = rows.filter((row) => {
    if (!globalFilter.trim()) return true;
    const q = globalFilter.toLowerCase();
    return (
      (row.user_name || '').toLowerCase().includes(q) ||
      (row.email || '').toLowerCase().includes(q) ||
      String(row.user_seq_id || '').includes(q)
    );
  });

  const totalPages = Math.ceil(filteredRows.length / pageSize);
  const paginatedRows = filteredRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Progress badge color helper
  const getProgressColor = (percentage) => {
    const p = parseFloat(percentage) || 0;
    if (p >= 75) return { bg: '#d4edda', color: '#2e7d45', border: '#b6dfc0' };
    if (p >= 40) return { bg: '#dbeafe', color: '#1a5faa', border: '#bfcfe8' };
    return { bg: '#fdecd8', color: '#b45a10', border: '#e8c8a8' };
  };

  const RenderStatCard = (item) => {
    const progressColor = getProgressColor(item.percentage);
    return (
      <Col md={12} className="mb-3" key={item.category_name}>
        <div className="stat-card">
          <div className="stat-card-title">{item.category_name}</div>
          <div className="stat-card-grid">
            {[
              { label: 'Attempted', value: item.attempted || 0 },
              { label: 'Total', value: item.total || 0 },
              { label: 'Score', value: item.score || 0 },
            ].map((s) => (
              <div className="stat-box" key={s.label}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
            ))}
            <div className="stat-box">
              <div className="stat-label">Progress</div>
              <div className="stat-value">
                <span
                  className="curr-badge"
                  style={{
                    background: progressColor.bg,
                    color: progressColor.color,
                    border: `1px solid ${progressColor.border}`,
                  }}
                >
                  {item.percentage || 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </Col>
    );
  };

  return (
    <>
      <style>{`
        .table-card-body { padding: 0 !important; }

        .table-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding: 24px 26px 18px;
          border-bottom: 1px solid #e2e8de;
          flex-wrap: wrap;
          gap: 12px;
        }
        .table-top-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .search-input-wrap { position: relative; }
        .search-input-wrap i {
          position: absolute; left: 10px; top: 50%;
          transform: translateY(-50%);
          color: #8fa688; font-size: 15px; pointer-events: none;
        }
        .search-input-wrap input {
          padding: 7px 12px 7px 32px;
          border-radius: 8px;
          border: 1px solid #e2e8de;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #1a2518;
          background: #f8faf6;
          outline: none;
          transition: border 0.18s;
          min-width: 200px;
        }
        .search-input-wrap input:focus { border-color: #4aab63; background: #fff; }

        /* Table */
        .custom-lms-table thead th {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #8fa688;
          text-transform: uppercase;
          text-align: left;
          padding: 11px 26px;
          background: #f8faf6;
          border-bottom: 1px solid #e2e8de;
          white-space: nowrap;
          font-weight: 500;
        }
        .custom-lms-table thead th.th-center { text-align: center; }
        .custom-lms-table tbody tr {
          border-bottom: 1px solid #e2e8de;
          transition: background 0.14s;
          cursor: default;
        }
        .custom-lms-table tbody tr:last-child { border-bottom: none; }
        .custom-lms-table tbody tr:hover { background: #eaf5ec; }
        .custom-lms-table td {
          padding: 13px 26px;
          font-size: 13px;
          vertical-align: middle;
          border-top: none;
        }
        .custom-lms-table td.td-center { text-align: center; }

        .td-id    { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-name  { font-weight: 700; color: #1a2518; }
        .td-email { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-num   { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #4a5e45; font-weight: 600; }

        .curr-badge {
          display: inline-flex;
          align-items: center;
          padding: 3px 10px;
          border-radius: 100px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 500;
        }

        .act-btn {
          width: 30px; height: 30px;
          border-radius: 8px;
          background: #f8faf6;
          border: 1px solid #e2e8de;
          display: inline-flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 15px;
          color: #8fa688;
          transition: all 0.18s;
          text-decoration: none;
        }
        .act-btn:hover { border-color: #4aab63; color: #2e7d45; background: #eaf5ec; }

        /* Pagination */
        .lms-pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 26px;
          border-top: 1px solid #e2e8de;
          background: #f8faf6;
          flex-wrap: wrap;
          gap: 8px;
        }
        .lms-pagination > span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #8fa688;
        }
        .lms-pagination-btns { display: flex; gap: 4px; }
        .pg-btn {
          min-width: 30px; height: 30px;
          border-radius: 8px;
          border: 1px solid #e2e8de;
          background: #fff;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #4a5e45;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          padding: 0 8px;
          transition: all 0.15s;
        }
        .pg-btn:hover:not(:disabled) { border-color: #4aab63; color: #2e7d45; background: #eaf5ec; }
        .pg-btn.active { background: #2e7d45; color: #fff; border-color: #2e7d45; }
        .pg-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        /* Analytics Modal stat cards */
        .stat-card {
          border: 1px solid #e2e8de;
          border-radius: 10px;
          background: #f8faf6;
          padding: 16px 20px;
        }
        .stat-card-title {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #4a5e45;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .stat-card-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        .stat-box {
          background: #fff;
          border: 1px solid #e2e8de;
          border-radius: 8px;
          padding: 10px 8px;
          text-align: center;
        }
        .stat-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #8fa688;
          margin-bottom: 6px;
        }
        .stat-value {
          font-size: 15px;
          font-weight: 800;
          color: #1a2518;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="page-content">
        <div className="container-fluid">
          {/* <Breadcrumbs title="Tables" breadcrumbItem="Performance" /> */}

          <Row>
            <Col>
              <Card
                className="border-0 shadow-sm mb-4 overflow-hidden"
                style={{ borderRadius: '14px' }}
              >
                <CardBody className="table-card-body">
                  {/* ── Table Header ── */}
                  <div className="table-top">
                    <div>
                      <h4
                        className="card-title mb-1"
                        style={{
                          fontSize: '16px',
                          fontWeight: '800',
                          color: '#1a2518',
                        }}
                      >
                        User Exam Performance
                      </h4>
                      <p
                        className="text-muted mb-0"
                        style={{ fontSize: '11px', color: '#8fa688' }}
                      >
                        Track and review student exercise activity
                      </p>
                    </div>
                    <div className="table-top-right">
                      <div className="search-input-wrap">
                        <i className="mdi mdi-magnify" />
                        <input
                          type="text"
                          placeholder="Search users..."
                          value={globalFilter}
                          onChange={(e) => {
                            setGlobalFilter(e.target.value);
                            setCurrentPage(1);
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* ── Table Body ── */}
                  {loading ? (
                    <div className="text-center py-5">
                      <div
                        className="spinner-border text-success"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <Table className="custom-lms-table table-borderless mb-0">
                        <thead>
                          <tr>
                            <th>User ID</th>
                            <th>User Name</th>
                            <th>Email</th>
                            <th>Attempted</th>
                            <th>Total</th>
                            <th className="th-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedRows.length === 0 ? (
                            <tr>
                              <td
                                colSpan="6"
                                className="text-center py-5 text-muted"
                              >
                                <p className="mb-0">No data found.</p>
                              </td>
                            </tr>
                          ) : (
                            paginatedRows.map((row) => (
                              <tr key={row.user_seq_id}>
                                <td className="td-id">#{row.user_seq_id}</td>
                                <td className="td-name">{row.user_name}</td>
                                <td className="td-email">{row.email}</td>
                                <td className="td-num">
                                  {row.attempted_exercise}
                                </td>
                                <td className="td-num">{row.total_exercise}</td>
                                <td className="td-center">
                                  <div
                                    className="act-btn"
                                    style={{ margin: '0 auto' }}
                                    onClick={() => handleReviewClick(row)}
                                    title="View Analytics"
                                  >
                                    <i className="mdi mdi-eye-outline" />
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* ── Pagination ── */}
                  {filteredRows.length > pageSize && (
                    <div className="lms-pagination">
                      <span>
                        Showing {(currentPage - 1) * pageSize + 1}–
                        {Math.min(currentPage * pageSize, filteredRows.length)}{' '}
                        of {filteredRows.length}
                      </span>
                      <div className="lms-pagination-btns">
                        <button
                          className="pg-btn"
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage((p) => p - 1)}
                        >
                          ←
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1)
                          .filter(
                            (p) =>
                              p === 1 ||
                              p === totalPages ||
                              Math.abs(p - currentPage) <= 1
                          )
                          .reduce((acc, p, idx, arr) => {
                            if (idx > 0 && p - arr[idx - 1] > 1)
                              acc.push('...');
                            acc.push(p);
                            return acc;
                          }, [])
                          .map((item, i) =>
                            item === '...' ? (
                              <span
                                key={`e-${i}`}
                                className="pg-btn"
                                style={{ cursor: 'default' }}
                              >
                                …
                              </span>
                            ) : (
                              <button
                                key={item}
                                className={`pg-btn${
                                  currentPage === item ? ' active' : ''
                                }`}
                                onClick={() => setCurrentPage(item)}
                              >
                                {item}
                              </button>
                            )
                          )}
                        <button
                          className="pg-btn"
                          disabled={currentPage === totalPages}
                          onClick={() => setCurrentPage((p) => p + 1)}
                        >
                          →
                        </button>
                      </div>
                    </div>
                  )}
                </CardBody>
              </Card>
            </Col>
          </Row>

          {/* ── Analytics Modal ── */}
          <Modal
            isOpen={modal}
            toggle={toggle}
            centered={false}
            size="lg"
            className="mt-5"
          >
            <ModalHeader toggle={toggle}>Performance Analytics</ModalHeader>
            <ModalBody>
              {modalLoading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : analyticsData.length > 0 ? (
                <Row>{analyticsData.map((item) => RenderStatCard(item))}</Row>
              ) : (
                <div
                  className="text-center py-5"
                  style={{
                    color: '#8fa688',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                  }}
                >
                  No analytics found for this user.
                </div>
              )}
            </ModalBody>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default ResponsiveTables;
