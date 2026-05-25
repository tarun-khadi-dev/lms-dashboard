import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardBody,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Table,
} from 'reactstrap';
import moment from 'moment';

// API Helpers
import { get } from '../../helpers/api_helper';
import { GET_LATEST_USERS } from '../../helpers/url_helper';

const LatestTranaction = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modal, setModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const toggleModal = () => setModal(!modal);

  const handleViewClick = (userData) => {
    setSelectedUser(userData);
    toggleModal();
  };

  useEffect(() => {
    get(GET_LATEST_USERS)
      .then((data) => {
        setUsers(data.items || data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching latest users:', error);
        setLoading(false);
      });
  }, []);

  // Limit data to exactly Top 10
  const top10Users = users.slice(0, 10);

  return (
    <React.Fragment>
      {/* ─── INJECTED EXACT CSS FROM DEMO ─── */}
      <style>
        {`
          .table-card-body {
            padding: 0 !important;
          }
          .table-top {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            padding: 24px 26px 18px;
            border-bottom: 1px solid #e2e8de;
          }
          .view-all-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 16px;
            border-radius: 8px;
            background: #2e7d45;
            color: #fff !important;
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px;
            font-weight: 500;
            cursor: pointer;
            transition: background 0.18s;
            text-decoration: none;
            box-shadow: 0 2px 8px rgba(46,125,69,0.25);
          }
          .view-all-btn:hover { background: #1e8a7a; }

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

          /* Column Specific Typography */
          .td-id { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
          .td-name { font-weight: 700; color: #1a2518; }
          .td-email { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
          .td-grade { font-size: 12px; color: #4a5e45; font-weight: 500; }
          .td-date { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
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
            display: flex; align-items: center; justify-content: center;
            cursor: pointer;
            font-size: 15px;
            color: #8fa688;
            transition: all 0.18s;
          }
          .act-btn:hover { border-color: #4aab63; color: #2e7d45; background: #eaf5ec; }
        `}
      </style>

      <Card
        className="border-0 shadow-sm mb-4 overflow-hidden"
        style={{ borderRadius: '14px' }}
      >
        <CardBody className="table-card-body">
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
                Top 10 Registrations
              </h4>
              <p
                className="text-muted mb-0 font-size-11"
                style={{ color: '#8fa688' }}
              >
                Most recent student enrollments
              </p>
            </div>
            <Link to="/Registration-List" className="view-all-btn">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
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
                  {top10Users.length > 0 ? (
                    top10Users.map((user, index) => {
                      // Determine the safe curriculum class color
                      const rawCurr = (user.curriculum || '')
                        .toUpperCase()
                        .trim();
                      const currClass = ['MOE', 'IGCSE', 'IB', 'CBSE'].includes(
                        rawCurr
                      )
                        ? `curr-${rawCurr}`
                        : 'curr-OTHER';

                      return (
                        <tr key={index}>
                          <td className="td-id">#{user.user_id || user.id}</td>
                          <td className="td-name">{user.child_name}</td>
                          <td className="td-email">{user.email}</td>
                          <td className="td-grade">{user.grade || 'N/A'}</td>

                          {/* Language WITHOUT Flag */}
                          <td>
                            <div className="lang-lbl">
                              {user.language || 'N/A'}
                            </div>
                          </td>

                          {/* Custom Curriculum Pill */}
                          <td>
                            <span className={`curr-badge ${currClass}`}>
                              {rawCurr || 'N/A'}
                            </span>
                          </td>

                          <td className="td-date">
                            {user.created_at
                              ? moment(user.created_at).format('DD MMM YYYY')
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
                      <td colSpan="8" className="text-center py-5 text-muted">
                        <p>No recent registrations found.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Detail Popup Modal */}
      <Modal isOpen={modal} toggle={toggleModal} centered>
        <ModalHeader toggle={toggleModal}>
          User Registration Details
        </ModalHeader>
        <ModalBody>
          {selectedUser && (
            <Table responsive borderless className="mb-0">
              <tbody>
                <tr>
                  <th scope="row" style={{ width: '40%' }}>
                    Parent Name:
                  </th>
                  <td>
                    {selectedUser.salutation}. {selectedUser.parent_name}
                  </td>
                </tr>
                <tr>
                  <th scope="row">Child Name:</th>
                  <td>{selectedUser.child_name}</td>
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

export default LatestTranaction;
