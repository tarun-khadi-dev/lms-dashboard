// import React, { useEffect, useState, useMemo } from 'react';
// import {
//   Card,
//   CardBody,
//   Col,
//   Container,
//   Row,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   ModalFooter,
//   Button,
//   Table,
// } from 'reactstrap';
// import moment from 'moment';

// // Import Components
// import Breadcrumbs from 'components/Common/Breadcrumb';
// import TableContainer from '../../../components/Common/TableContainer';

// // Import Column Formatters
// // Note: UserName and MobileCol were removed here as they are no longer in the main table.
// import { CustId, ChildName, EmailCol, JoiningDate } from './EcommerceCustCol';

// // ✅ IMPORT YOUR DYNAMIC API HELPERS
// import { get } from '../../../helpers/api_helper';
// import { GET_ALL_USERS } from '../../../helpers/url_helper';

// const EcommerceCustomers = () => {
//   document.title = 'Registration | Konzeptes';

//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Modal State
//   const [modal, setModal] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);

//   const toggleModal = () => setModal(!modal);

//   const handleViewClick = (userData) => {
//     setSelectedUser(userData);
//     toggleModal();
//   };

//   useEffect(() => {
//     // ✅ DYNAMIC GET FOR ALL USERS
//     get(GET_ALL_USERS)
//       .then((data) => {
//         setUsers(data.items || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error('API Error:', err);
//         setLoading(false);
//       });
//   }, []);

//   const columns = useMemo(
//     () => [
//       {
//         Header: 'ID',
//         accessor: 'user_id',
//         Cell: (cellProps) => <CustId {...cellProps} />,
//       },
//       {
//         Header: 'Child Name',
//         accessor: 'child_name',
//         filterable: true,
//         Cell: (cellProps) => <ChildName {...cellProps} />,
//       },
//       {
//         Header: 'Email',
//         accessor: 'email',
//         filterable: true,
//         Cell: (cellProps) => <EmailCol {...cellProps} />,
//       },
//       {
//         Header: 'Grade',
//         accessor: 'grade',
//         filterable: true,
//       },
//       {
//         Header: 'Language',
//         accessor: 'language',
//         filterable: true,
//       },
//       {
//         Header: 'Curriculum',
//         accessor: 'curriculum',
//         filterable: true,
//       },
//       {
//         Header: 'Date Joined',
//         accessor: 'created_at',
//         Cell: (cellProps) => <JoiningDate {...cellProps} />,
//       },
//       {
//         Header: 'Action',
//         accessor: 'view',
//         disableFilters: true,
//         Cell: (cellProps) => (
//           <div
//             onClick={() => handleViewClick(cellProps.row.original)}
//             style={{
//               cursor: 'pointer',
//               width: '32px',
//               height: '32px',
//               border: '1px solid #e9ebec',
//               borderRadius: '8px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               backgroundColor: '#fff',
//             }}
//           >
//             <i
//               className="mdi mdi-eye-outline"
//               style={{ color: '#2f9237ff', fontSize: '16px' }}
//             />
//           </div>
//         ),
//       },
//     ],
//     []
//   );

//   return (
//     <React.Fragment>
//       <div className="page-content">
//         <Container fluid>
//           <Breadcrumbs
//             title="Registration"
//             breadcrumbItem="Registration List"
//           />
//           <Row>
//             <Col xs="12">
//               <Card>
//                 <CardBody>
//                   <div className="d-flex align-items-center justify-content-between mb-4">
//                     <h4 className="card-title mb-0">Registration List</h4>
//                   </div>

//                   {loading ? (
//                     <div className="text-center py-4">
//                       <div
//                         className="spinner-border text-primary"
//                         role="status"
//                       >
//                         <span className="sr-only">Loading...</span>
//                       </div>
//                     </div>
//                   ) : (
//                     <TableContainer
//                       columns={columns}
//                       data={users}
//                       isGlobalFilter={true}
//                       customPageSize={10}
//                       tableClass="align-middle table-nowrap mb-0"
//                       theadClass="table-light"
//                     />
//                   )}
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>
//         </Container>
//       </div>

//       {/* Details Modal Popup */}
//       <Modal isOpen={modal} toggle={toggleModal} centered>
//         <ModalHeader toggle={toggleModal}>Registration Details</ModalHeader>
//         <ModalBody>
//           {selectedUser && (
//             <Table responsive borderless className="mb-0">
//               <tbody>
//                 <tr>
//                   <th scope="row" style={{ width: '40%' }}>
//                     Parent Name:
//                   </th>
//                   <td className="text-capitalize">
//                     {selectedUser.salutation}. {selectedUser.parent_name}
//                   </td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Child Name:</th>
//                   <td className="text-capitalize">{selectedUser.child_name}</td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Mobile:</th>
//                   <td>{selectedUser.mobile}</td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Email:</th>
//                   <td>{selectedUser.email}</td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Grade:</th>
//                   <td>{selectedUser.grade}</td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Language:</th>
//                   <td>{selectedUser.language}</td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Curriculum:</th>
//                   <td>{selectedUser.curriculum}</td>
//                 </tr>
//                 <tr>
//                   <th scope="row">Date Joined:</th>
//                   <td>
//                     {moment(selectedUser.created_at).format('DD MMM YYYY')}
//                   </td>
//                 </tr>
//               </tbody>
//             </Table>
//           )}
//         </ModalBody>
//         <ModalFooter>
//           <Button color="secondary" onClick={toggleModal}>
//             Close
//           </Button>
//         </ModalFooter>
//       </Modal>
//     </React.Fragment>
//   );
// };

// export default EcommerceCustomers;

import React, { useEffect, useState } from 'react';
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Table,
} from 'reactstrap';
import moment from 'moment';

import Breadcrumbs from 'components/Common/Breadcrumb';
import { get } from '../../../helpers/api_helper';
import { GET_ALL_USERS } from '../../../helpers/url_helper';

const EcommerceCustomers = () => {
  document.title = 'Registration | Konzeptes';

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [globalFilter, setGlobalFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const toggleModal = () => setModal(!modal);

  const handleViewClick = (userData) => {
    setSelectedUser(userData);
    toggleModal();
  };

  useEffect(() => {
    get(GET_ALL_USERS)
      .then((data) => {
        setUsers(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('API Error:', err);
        setLoading(false);
      });
  }, []);

  // Filter + paginate
  const filteredUsers = users.filter((u) => {
    if (!globalFilter.trim()) return true;
    const q = globalFilter.toLowerCase();
    return (
      (u.child_name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.grade || '').toLowerCase().includes(q) ||
      (u.language || '').toLowerCase().includes(q) ||
      (u.curriculum || '').toLowerCase().includes(q) ||
      String(u.user_id || '').includes(q)
    );
  });

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getCurrClass = (curriculum) => {
    const c = (curriculum || '').toUpperCase().trim();
    if (['MOE', 'IGCSE', 'IB', 'CBSE'].includes(c)) return `curr-${c}`;
    return 'curr-OTHER';
  };

  return (
    <React.Fragment>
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

        .td-id    { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-name  { font-weight: 700; color: #1a2518; }
        .td-email { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-grade { font-size: 12px; color: #4a5e45; font-weight: 500; }
        .td-date  { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .lang-lbl { font-size: 12px; color: #4a5e45; font-weight: 600; }

        /* Curriculum Pills */
        .curr-badge {
          display: inline-flex;
          align-items: center;
          padding: 3px 10px;
          border-radius: 100px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 500;
        }
        .curr-MOE   { background: #d4edda; color: #2e7d45; border: 1px solid #b6dfc0; }
        .curr-IGCSE { background: #dbeafe; color: #1a5faa; border: 1px solid #bfcfe8; }
        .curr-IB    { background: #d0ede9; color: #1e8a7a; border: 1px solid #a8d8d2; }
        .curr-CBSE  { background: #fdecd8; color: #b45a10; border: 1px solid #e8c8a8; }
        .curr-OTHER { background: #e2e8de; color: #4a5e45; border: 1px solid #c9d6c4; }

        /* Action Button */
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
      `}</style>

      <div className="page-content">
        <Container fluid>
          {/* <Breadcrumbs
            title="Registration"
            breadcrumbItem="Registration List"
          /> */}
          <Row>
            <Col xs="12">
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
                        Registration List
                      </h4>
                      <p
                        className="text-muted mb-0"
                        style={{ fontSize: '11px', color: '#8fa688' }}
                      >
                        All enrolled students
                      </p>
                    </div>
                    <div className="table-top-right">
                      <div className="search-input-wrap">
                        <i className="mdi mdi-magnify" />
                        <input
                          type="text"
                          placeholder="Search registrations..."
                          value={globalFilter}
                          onChange={(e) => {
                            setGlobalFilter(e.target.value);
                            setCurrentPage(1);
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* ── Table ── */}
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
                            <th>ID</th>
                            <th>Child Name</th>
                            <th>Email</th>
                            <th>Grade</th>
                            <th>Language</th>
                            <th>Curriculum</th>
                            <th>Date Joined</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedUsers.length > 0 ? (
                            paginatedUsers.map((user, index) => {
                              const rawCurr = (user.curriculum || '')
                                .toUpperCase()
                                .trim();
                              const currClass = getCurrClass(user.curriculum);
                              return (
                                <tr key={user.user_id || index}>
                                  <td className="td-id">#{user.user_id}</td>
                                  <td className="td-name">{user.child_name}</td>
                                  <td className="td-email">{user.email}</td>
                                  <td className="td-grade">
                                    {user.grade || 'N/A'}
                                  </td>
                                  <td>
                                    <div className="lang-lbl">
                                      {user.language || 'N/A'}
                                    </div>
                                  </td>
                                  <td>
                                    <span className={`curr-badge ${currClass}`}>
                                      {rawCurr || 'N/A'}
                                    </span>
                                  </td>
                                  <td className="td-date">
                                    {user.created_at
                                      ? moment(user.created_at).format(
                                          'DD MMM YYYY'
                                        )
                                      : 'N/A'}
                                  </td>
                                  <td>
                                    <div
                                      className="act-btn"
                                      onClick={() => handleViewClick(user)}
                                      title="View Details"
                                    >
                                      <i className="mdi mdi-eye-outline" />
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <tr>
                              <td
                                colSpan="8"
                                className="text-center py-5 text-muted"
                              >
                                <p className="mb-0">No registrations found.</p>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* ── Pagination ── */}
                  {filteredUsers.length > pageSize && (
                    <div className="lms-pagination">
                      <span>
                        Showing {(currentPage - 1) * pageSize + 1}–
                        {Math.min(currentPage * pageSize, filteredUsers.length)}{' '}
                        of {filteredUsers.length}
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
        </Container>
      </div>

      {/* ── Detail Modal ── */}
      <Modal isOpen={modal} toggle={toggleModal} centered>
        <ModalHeader toggle={toggleModal}>Registration Details</ModalHeader>
        <ModalBody>
          {selectedUser && (
            <Table responsive borderless className="mb-0">
              <tbody>
                <tr>
                  <th scope="row" style={{ width: '40%' }}>
                    Parent Name:
                  </th>
                  <td className="text-capitalize">
                    {selectedUser.salutation}. {selectedUser.parent_name}
                  </td>
                </tr>
                <tr>
                  <th scope="row">Child Name:</th>
                  <td className="text-capitalize">{selectedUser.child_name}</td>
                </tr>
                <tr>
                  <th scope="row">Mobile:</th>
                  <td>{selectedUser.mobile}</td>
                </tr>
                <tr>
                  <th scope="row">Email:</th>
                  <td>{selectedUser.email}</td>
                </tr>
                <tr>
                  <th scope="row">Grade:</th>
                  <td>{selectedUser.grade}</td>
                </tr>
                <tr>
                  <th scope="row">Language:</th>
                  <td>{selectedUser.language}</td>
                </tr>
                <tr>
                  <th scope="row">Curriculum:</th>
                  <td>{selectedUser.curriculum}</td>
                </tr>
                <tr>
                  <th scope="row">Date Joined:</th>
                  <td>
                    {moment(selectedUser.created_at).format('DD MMM YYYY')}
                  </td>
                </tr>
              </tbody>
            </Table>
          )}
        </ModalBody>
        <ModalFooter>
          <Button
            color="secondary"
            onClick={toggleModal}
            className="rounded-pill px-4"
          >
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </React.Fragment>
  );
};

export default EcommerceCustomers;
