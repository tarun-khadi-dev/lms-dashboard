// import React, { useEffect, useMemo, useState } from 'react';
// import { Link } from 'react-router-dom';
// import '../../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
// import TableContainer from '../../../components/Common/TableContainer';
// import * as Yup from 'yup';
// import { useFormik } from 'formik';
// import Swal from 'sweetalert2';
// import Breadcrumbs from '../../../components/Common/Breadcrumb';
// import DeleteModal from '../../../components/Common/DeleteModal';
// import GlobalLoader from '../../../components/Common/GlobalLoader';

// import {
//   Button,
//   Col,
//   Row,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Form,
//   Input,
//   FormFeedback,
//   Label,
//   Card,
//   CardBody,
// } from 'reactstrap';

// // ✅ IMPORT YOUR DYNAMIC API HELPERS
// import { get, post, put, del } from '../../../helpers/api_helper';
// import { STAFF_API } from '../../../helpers/url_helper';

// function EcommerceOrder() {
//   document.title = 'Staff Management | Konzeptes';

//   const [modal, setModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [isView, setIsView] = useState(false);
//   const [order, setOrder] = useState(null);
//   const [staffList, setStaffList] = useState([]);
//   const [deleteModal, setDeleteModal] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   useEffect(() => {
//     if (modal || deleteModal) {
//       document.body.style.overflow = 'hidden';
//       document.body.style.paddingRight = '0px';
//     } else {
//       document.body.style.overflow = 'auto';
//       document.body.style.paddingRight = '0px';
//     }
//     return () => {
//       document.body.style.overflow = 'auto';
//       document.body.style.paddingRight = '0px';
//     };
//   }, [modal, deleteModal]);

//   const fetchStaff = (showLoader = false) => {
//     if (showLoader) setLoading(true);

//     // ✅ DYNAMIC GET
//     get(STAFF_API)
//       .then((data) => {
//         // setStaffList(data.items || []);
//         const sortedData = (data.items || []).sort(
//           (a, b) => b.user_id - a.user_id // 🔥 latest first
//         );

//         setStaffList(sortedData);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error('Fetch Error:', err);
//         setLoading(false);
//       });
//   };

//   useEffect(() => {
//     fetchStaff(true);
//   }, []);

//   const handleDeleteOrder = () => {
//     if (order && order.user_id) {
//       setDeleteModal(false);
//       setLoading(true);

//       // ✅ DYNAMIC DELETE
//       del(`${STAFF_API}/${order.user_id}`)
//         .then(() => {
//           setLoading(false);
//           validation.resetForm();
//           Swal.fire({
//             title: 'Deleted!',
//             text: 'Staff member has been removed successfully.',
//             icon: 'success',
//             iconColor: '#34c38f',
//             confirmButtonColor: '#34c38f',
//             confirmButtonText: 'Okay',
//           });
//           fetchStaff();
//         })
//         .catch((err) => {
//           console.error('Delete Error:', err);
//           setLoading(false);
//         });
//     }
//   };

//   const validation = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       name: order?.name || '',
//       gender: order?.gender || 'Male',
//       email: order?.email || '',
//       mobile_number: order?.mobile_number || '',
//       role: order?.role || 'Staff',
//       status: order?.status || 'yes',
//       password: '',
//     },
//     validationSchema: Yup.object({
//       name: Yup.string().required('Please Enter Name'),
//       email: Yup.string().email('Invalid email').required('Please Enter Email'),
//       mobile_number: Yup.string().required('Please Enter Mobile Number'),
//       password: Yup.string()
//         .min(6, 'Minimum 6 characters')
//         .required('Please Enter Password'),
//     }),
//     onSubmit: (values) => {
//       setLoading(true);

//       // ✅ DYNAMIC POST OR PUT DEPENDING ON IF IT IS AN EDIT
//       const apiCall = isEdit
//         ? put(`${STAFF_API}/${order.user_id}`, values)
//         : post(STAFF_API, values);

//       apiCall
//         .then(() => {
//           setLoading(false);
//           Swal.fire({
//             title: isEdit ? 'Updated Successfully!' : 'Added Successfully!',
//             icon: 'success',
//             iconColor: '#34c38f',
//             confirmButtonText: 'Okay',
//             confirmButtonColor: '#34c38f',
//           });
//           fetchStaff();
//           toggle();
//         })
//         .catch((err) => {
//           console.error('Submit Error:', err);
//           setLoading(false);
//         });
//     },
//   });

//   const toggle = () => {
//     setModal(!modal);
//     if (modal) {
//       setOrder(null);
//       setIsEdit(false);
//       setIsView(false);
//     }
//     setShowPassword(false);
//   };

//   const handleAddClicks = () => {
//     setOrder(null);
//     setIsEdit(false);
//     setIsView(false);
//     validation.resetForm();
//     setModal(true);
//   };

//   const handleEditClick = (staff) => {
//     setOrder(staff);
//     setIsEdit(true);
//     setIsView(false);
//     setModal(true);
//   };

//   const handleViewClick = (staff) => {
//     setLoading(true);

//     // ✅ DYNAMIC GET FOR SINGLE USER
//     get(`${STAFF_API}/${staff.user_id}`)
//       .then((data) => {
//         setLoading(false);
//         setOrder(data.items ? data.items[0] : data);
//         setIsEdit(false);
//         setIsView(true);
//         setModal(true);
//       })
//       .catch((err) => {
//         console.error('View Error:', err);
//         setLoading(false);
//       });
//   };

//   const columns = useMemo(
//     () => [
//       { Header: 'Sr No.', accessor: 'user_id' },
//       { Header: 'Name', accessor: 'name' },
//       { Header: 'Gender', accessor: 'gender' },
//       { Header: 'Email ID', accessor: 'email' },
//       { Header: 'Role', accessor: 'role' },
//       {
//         Header: 'Status',
//         accessor: 'status',
//         Cell: (cellProps) => (
//           <div className="d-flex justify-content-center align-items-center">
//             <div className="form-check form-switch mb-0">
//               <input
//                 type="checkbox"
//                 className="form-check-input"
//                 style={{
//                   cursor: 'pointer',
//                   transform: 'scale(1.4)',
//                   backgroundColor:
//                     cellProps.row.original.status === 'yes' ? 'primary' : '',
//                 }}
//                 checked={cellProps.row.original.status === 'yes'}
//                 onChange={() => {
//                   const updated = {
//                     ...cellProps.row.original,
//                     status:
//                       cellProps.row.original.status === 'yes' ? 'no' : 'yes',
//                   };
//                   setLoading(true);

//                   put(`${STAFF_API}/${updated.user_id}`, updated)
//                     .then(() => {
//                       setLoading(false);
//                       fetchStaff();
//                     })
//                     .catch((err) => {
//                       console.error('Status Update Error:', err);
//                       setLoading(false);
//                     });
//                 }}
//               />
//             </div>
//           </div>
//         ),
//       },
//       {
//         Header: 'Action',
//         accessor: 'action',
//         Cell: (cellProps) => (
//           <div className="d-flex justify-content-center align-items-center gap-2">
//             <Link
//               to="#"
//               className="text-primary border p-1 rounded"
//               onClick={() => handleViewClick(cellProps.row.original)}
//             >
//               <i className="mdi mdi-eye font-size-18" />
//             </Link>
//             <Link
//               to="#"
//               className="text-success border p-1 rounded"
//               onClick={() => handleEditClick(cellProps.row.original)}
//             >
//               <i className="mdi mdi-pencil font-size-18" />
//             </Link>
//             <Link
//               to="#"
//               className="text-danger border p-1 rounded"
//               onClick={() => {
//                 setOrder(cellProps.row.original);
//                 setDeleteModal(true);
//               }}
//             >
//               <i className="mdi mdi-delete font-size-18" />
//             </Link>
//           </div>
//         ),
//       },
//     ],
//     []
//   );

//   return (
//     <>
//       <GlobalLoader loading={loading} />
//       <DeleteModal
//         show={deleteModal}
//         onDeleteClick={handleDeleteOrder}
//         onCloseClick={() => setDeleteModal(false)}
//       />
//       <div className="page-content">
//         <div className="container-fluid">
//           <Breadcrumbs title="Staff" breadcrumbItem="Staff List" />
//           <Row>
//             <Col xs="12">
//               <Card>
//                 <CardBody>
//                   <TableContainer
//                     columns={columns}
//                     data={staffList}
//                     isGlobalFilter
//                     isAddOptions
//                     handleOrderClicks={handleAddClicks}
//                     customPageSize={10}
//                   />
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>

//           <Modal
//             isOpen={modal}
//             toggle={toggle}
//             size="lg"
//             centered={false}
//             backdrop="static"
//             className="mt-5"
//           >
//             <ModalHeader toggle={toggle}>
//               {isView ? 'View Details' : isEdit ? 'Edit Details' : 'Add Staff'}
//             </ModalHeader>

//             <ModalBody>
//               <Form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   validation.handleSubmit();
//                 }}
//               >
//                 <Row>
//                   <Col md={6}>
//                     <div className="mb-3">
//                       <Label>Name</Label>
//                       <Input
//                         readOnly={isView}
//                         {...validation.getFieldProps('name')}
//                         invalid={
//                           !!(validation.touched.name && validation.errors.name)
//                         }
//                       />
//                       {validation.touched.name && validation.errors.name && (
//                         <FormFeedback>{validation.errors.name}</FormFeedback>
//                       )}
//                     </div>
//                   </Col>
//                   <Col md={6}>
//                     <div className="mb-3">
//                       <Label>Email ID</Label>
//                       <Input
//                         readOnly={isView}
//                         {...validation.getFieldProps('email')}
//                         invalid={
//                           !!(
//                             validation.touched.email && validation.errors.email
//                           )
//                         }
//                       />
//                       {validation.touched.email && validation.errors.email && (
//                         <FormFeedback>{validation.errors.email}</FormFeedback>
//                       )}
//                     </div>
//                   </Col>
//                 </Row>
//                 <Row>
//                   <Col md={6}>
//                     <div className="mb-3">
//                       <Label>Mobile Number</Label>
//                       <Input
//                         readOnly={isView}
//                         {...validation.getFieldProps('mobile_number')}
//                         invalid={
//                           !!(
//                             validation.touched.mobile_number &&
//                             validation.errors.mobile_number
//                           )
//                         }
//                       />
//                     </div>
//                   </Col>
//                   <Col md={6}>
//                     <div className="mb-3">
//                       <Label>Gender</Label>
//                       <Input
//                         type="select"
//                         disabled={isView}
//                         {...validation.getFieldProps('gender')}
//                       >
//                         <option value="Male">Male</option>
//                         <option value="Female">Female</option>
//                       </Input>
//                     </div>
//                   </Col>
//                 </Row>
//                 <Row>
//                   <Col md={6}>
//                     <div className="mb-3">
//                       <Label>Role</Label>
//                       <Input
//                         type="select"
//                         disabled={isView}
//                         {...validation.getFieldProps('role')}
//                       >
//                         <option value="Staff">Staff</option>
//                         <option value="Manager">Manager</option>
//                         <option value="Admin">Admin</option>
//                       </Input>
//                     </div>
//                   </Col>
//                   <Col md={6}>
//                     <div className="mb-3 position-relative w-100">
//                       <Label>Password</Label>

//                       {/* <Input
//                         type={showPassword ? "text" : "password"}
//                         {...validation.getFieldProps("password")}
//                         className="w-100"
//                         style={{ paddingRight: "40px" }} // 👈 ONLY this much
//                         invalid={
//                           !!(
//                             validation.touched.password &&
//                             validation.errors.password
//                           )
//                         }
//                       /> */}
//                       <Input
//                         type={showPassword ? 'text' : 'password'}
//                         name="password"
//                         autoComplete="new-password" // 🔥 IMPORTANT FIX
//                         value={validation.values.password || ''}
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         style={{ paddingRight: '40px' }}
//                       />
//                       {/* Eye Icon */}
//                       <span
//                         onClick={() => setShowPassword(!showPassword)}
//                         style={{
//                           position: 'absolute',
//                           right: '12px',
//                           top: '50%',
//                           // transform: "translateY(-0%)",
//                           cursor: 'pointer',
//                           zIndex: 2,
//                         }}
//                       >
//                         <i
//                           className={
//                             showPassword
//                               ? 'mdi mdi-eye-off-outline'
//                               : 'mdi mdi-eye-outline'
//                           }
//                         />
//                       </span>

//                       {validation.touched.password &&
//                         validation.errors.password && (
//                           <FormFeedback>
//                             {validation.errors.password}
//                           </FormFeedback>
//                         )}
//                     </div>
//                   </Col>
//                 </Row>

//                 {!isView && (
//                   <div className="text-end mt-3">
//                     <Button color="success" type="submit">
//                       {isEdit ? 'Update ' : 'Submit'}
//                     </Button>
//                   </div>
//                 )}
//               </Form>
//             </ModalBody>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// }

// export default EcommerceOrder;

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Swal from 'sweetalert2';
import Breadcrumbs from '../../../components/Common/Breadcrumb';
import DeleteModal from '../../../components/Common/DeleteModal';
import GlobalLoader from '../../../components/Common/GlobalLoader';

import {
  Button,
  Col,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Input,
  FormFeedback,
  Label,
  Card,
  CardBody,
  Table,
} from 'reactstrap';

import { get, post, put, del } from '../../../helpers/api_helper';
import { STAFF_API } from '../../../helpers/url_helper';

function EcommerceOrder() {
  document.title = 'Staff Management | Konzeptes';

  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [order, setOrder] = useState(null);
  const [staffList, setStaffList] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    if (modal || deleteModal) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '0px';
    } else {
      document.body.style.overflow = 'auto';
      document.body.style.paddingRight = '0px';
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.body.style.paddingRight = '0px';
    };
  }, [modal, deleteModal]);

  const fetchStaff = (showLoader = false) => {
    if (showLoader) setLoading(true);
    get(STAFF_API)
      .then((data) => {
        const sortedData = (data.items || []).sort(
          (a, b) => b.user_id - a.user_id
        );
        setStaffList(sortedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch Error:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchStaff(true);
  }, []);

  const handleDeleteOrder = () => {
    if (order && order.user_id) {
      setDeleteModal(false);
      setLoading(true);
      del(`${STAFF_API}/${order.user_id}`)
        .then(() => {
          setLoading(false);
          validation.resetForm();
          Swal.fire({
            title: 'Deleted!',
            text: 'Staff member has been removed successfully.',
            icon: 'success',
            iconColor: '#34c38f',
            confirmButtonColor: '#34c38f',
            confirmButtonText: 'Okay',
          });
          fetchStaff();
        })
        .catch((err) => {
          console.error('Delete Error:', err);
          setLoading(false);
        });
    }
  };

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: order?.name || '',
      gender: order?.gender || 'Male',
      email: order?.email || '',
      mobile_number: order?.mobile_number || '',
      role: order?.role || 'Staff',
      status: order?.status || 'yes',
      password: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Please Enter Name'),
      email: Yup.string().email('Invalid email').required('Please Enter Email'),
      mobile_number: Yup.string().required('Please Enter Mobile Number'),
      password: Yup.string()
        .min(6, 'Minimum 6 characters')
        .required('Please Enter Password'),
    }),
    onSubmit: (values) => {
      setLoading(true);
      const apiCall = isEdit
        ? put(`${STAFF_API}/${order.user_id}`, values)
        : post(STAFF_API, values);

      apiCall
        .then(() => {
          setLoading(false);
          Swal.fire({
            title: isEdit ? 'Updated Successfully!' : 'Added Successfully!',
            icon: 'success',
            iconColor: '#34c38f',
            confirmButtonText: 'Okay',
            confirmButtonColor: '#34c38f',
          });
          fetchStaff();
          toggle();
        })
        .catch((err) => {
          console.error('Submit Error:', err);
          setLoading(false);
        });
    },
  });

  const toggle = () => {
    setModal(!modal);
    if (modal) {
      setOrder(null);
      setIsEdit(false);
      setIsView(false);
    }
    setShowPassword(false);
  };

  const handleAddClicks = () => {
    setOrder(null);
    setIsEdit(false);
    setIsView(false);
    validation.resetForm();
    setModal(true);
  };

  const handleEditClick = (staff) => {
    setOrder(staff);
    setIsEdit(true);
    setIsView(false);
    setModal(true);
  };

  const handleViewClick = (staff) => {
    setLoading(true);
    get(`${STAFF_API}/${staff.user_id}`)
      .then((data) => {
        setLoading(false);
        setOrder(data.items ? data.items[0] : data);
        setIsEdit(false);
        setIsView(true);
        setModal(true);
      })
      .catch((err) => {
        console.error('View Error:', err);
        setLoading(false);
      });
  };

  const handleStatusToggle = (staffMember) => {
    const updated = {
      ...staffMember,
      status: staffMember.status === 'yes' ? 'no' : 'yes',
    };
    setLoading(true);
    put(`${STAFF_API}/${updated.user_id}`, updated)
      .then(() => {
        setLoading(false);
        fetchStaff();
      })
      .catch((err) => {
        console.error('Status Update Error:', err);
        setLoading(false);
      });
  };

  // Filtered + paginated data
  const filteredStaff = useMemo(() => {
    if (!globalFilter.trim()) return staffList;
    const q = globalFilter.toLowerCase();
    return staffList.filter(
      (s) =>
        (s.name || '').toLowerCase().includes(q) ||
        (s.email || '').toLowerCase().includes(q) ||
        (s.role || '').toLowerCase().includes(q) ||
        (s.gender || '').toLowerCase().includes(q) ||
        String(s.user_id || '').includes(q)
    );
  }, [staffList, globalFilter]);

  const totalPages = Math.ceil(filteredStaff.length / pageSize);
  const paginatedStaff = filteredStaff.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getRoleClass = (role) => {
    const r = (role || '').toUpperCase().trim();
    if (r === 'ADMIN') return 'role-ADMIN';
    if (r === 'MANAGER') return 'role-MANAGER';
    return 'role-STAFF';
  };

  return (
    <>
      <GlobalLoader loading={loading} />
      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteOrder}
        onCloseClick={() => setDeleteModal(false)}
      />

      {/* ─── SAME CSS DESIGN SYSTEM AS LATESTTRANSACTION ─── */}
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

        .search-input-wrap {
          position: relative;
        }
        .search-input-wrap i {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: #8fa688;
          font-size: 15px;
          pointer-events: none;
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
        .search-input-wrap input:focus {
          border-color: #4aab63;
          background: #fff;
        }

        .add-btn {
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
          border: none;
          box-shadow: 0 2px 8px rgba(46,125,69,0.25);
        }
        .add-btn:hover { background: #1e8a7a; }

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
        .custom-lms-table thead th.text-center-col { text-align: center; }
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
        .custom-lms-table td.text-center-col { text-align: center; }

        /* Column typography */
        .td-id   { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-name { font-weight: 700; color: #1a2518; }
        .td-email{ font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-gender { font-size: 12px; color: #4a5e45; font-weight: 500; }

        /* Role pills */
        .role-badge {
          display: inline-flex;
          align-items: center;
          padding: 3px 10px;
          border-radius: 100px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 500;
        }
        .role-ADMIN   { background: #d4edda; color: #2e7d45; border: 1px solid #b6dfc0; }
        .role-MANAGER { background: #dbeafe; color: #1a5faa; border: 1px solid #bfcfe8; }
        .role-STAFF   { background: #e2e8de; color: #4a5e45; border: 1px solid #c9d6c4; }

        /* Action buttons */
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
        .act-btn.edit:hover  { border-color: #4aab63; color: #2e7d45; background: #eaf5ec; }
        .act-btn.danger:hover { border-color: #e57373; color: #c62828; background: #fdecea; }

        /* Status toggle */
        .status-toggle {
          width: 36px; height: 20px;
          border-radius: 100px;
          border: none;
          cursor: pointer;
          position: relative;
          transition: background 0.2s;
          outline: none;
          flex-shrink: 0;
        }
        .status-toggle::after {
          content: '';
          position: absolute;
          width: 14px; height: 14px;
          border-radius: 50%;
          background: #fff;
          top: 3px; left: 3px;
          transition: transform 0.2s;
          box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        }
        .status-toggle.on  { background: #2e7d45; }
        .status-toggle.on::after { transform: translateX(16px); }
        .status-toggle.off { background: #ccd8c7; }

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
        .lms-pagination span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #8fa688;
        }
        .lms-pagination-btns {
          display: flex;
          gap: 4px;
        }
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
        <div className="container-fluid">
          {/* <Breadcrumbs title="Staff" breadcrumbItem="Staff List" /> */}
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
                      {/* <h4
                        className="card-title mb-1"
                        style={{
                          fontSize: '16px',
                          fontWeight: '800',
                          color: '#1a2518',
                        }}
                      >
                        Staff List
                      </h4> */}
                      <p
                        className="text-muted mb-0"
                        style={{ fontSize: '11px', color: '#8fa688' }}
                      >
                        Manage all staff members
                      </p>
                    </div>
                    <div className="table-top-right">
                      <div className="search-input-wrap">
                        <i className="mdi mdi-magnify" />
                        <input
                          type="text"
                          placeholder="Search staff..."
                          value={globalFilter}
                          onChange={(e) => {
                            setGlobalFilter(e.target.value);
                            setCurrentPage(1);
                          }}
                        />
                      </div>
                      <button className="add-btn" onClick={handleAddClicks}>
                        <i className="mdi mdi-plus" /> Add Staff
                      </button>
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
                            <th>Name</th>
                            <th>Gender</th>
                            <th>Email ID</th>
                            <th>Role</th>
                            <th className="text-center-col">Status</th>
                            <th className="text-center-col">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedStaff.length > 0 ? (
                            paginatedStaff.map((staff, index) => (
                              <tr key={staff.user_id || index}>
                                <td className="td-id">#{staff.user_id}</td>
                                <td className="td-name">{staff.name}</td>
                                <td className="td-gender">
                                  {staff.gender || 'N/A'}
                                </td>
                                <td className="td-email">{staff.email}</td>
                                <td>
                                  <span
                                    className={`role-badge ${getRoleClass(
                                      staff.role
                                    )}`}
                                  >
                                    {staff.role || 'Staff'}
                                  </span>
                                </td>
                                <td className="text-center-col">
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    <button
                                      className={`status-toggle ${
                                        staff.status === 'yes' ? 'on' : 'off'
                                      }`}
                                      onClick={() => handleStatusToggle(staff)}
                                      title={
                                        staff.status === 'yes'
                                          ? 'Active'
                                          : 'Inactive'
                                      }
                                    />
                                  </div>
                                </td>
                                <td className="text-center-col">
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'center',
                                      gap: '6px',
                                    }}
                                  >
                                    <div
                                      className="act-btn"
                                      onClick={() => handleViewClick(staff)}
                                      title="View Details"
                                    >
                                      <i className="mdi mdi-eye-outline" />
                                    </div>
                                    <div
                                      className="act-btn edit"
                                      onClick={() => handleEditClick(staff)}
                                      title="Edit"
                                    >
                                      <i className="mdi mdi-pencil-outline" />
                                    </div>
                                    <div
                                      className="act-btn danger"
                                      onClick={() => {
                                        setOrder(staff);
                                        setDeleteModal(true);
                                      }}
                                      title="Delete"
                                    >
                                      <i className="mdi mdi-trash-can-outline" />
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td
                                colSpan="7"
                                className="text-center py-5 text-muted"
                              >
                                <p className="mb-0">No staff members found.</p>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* ── Pagination ── */}
                  {filteredStaff.length > pageSize && (
                    <div className="lms-pagination">
                      <span>
                        Showing {(currentPage - 1) * pageSize + 1}–
                        {Math.min(currentPage * pageSize, filteredStaff.length)}{' '}
                        of {filteredStaff.length}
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
                            if (idx > 0 && p - arr[idx - 1] > 1) {
                              acc.push('...');
                            }
                            acc.push(p);
                            return acc;
                          }, [])
                          .map((item, i) =>
                            item === '...' ? (
                              <span
                                key={`ellipsis-${i}`}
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

          {/* ── Add / Edit / View Modal ── */}
          <Modal
            isOpen={modal}
            toggle={toggle}
            size="lg"
            centered={false}
            backdrop="static"
            className="mt-5"
          >
            <ModalHeader toggle={toggle}>
              {isView
                ? 'View Staff Details'
                : isEdit
                ? 'Edit Staff'
                : 'Add Staff'}
            </ModalHeader>

            <ModalBody>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                }}
              >
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <Label>Name</Label>
                      <Input
                        readOnly={isView}
                        {...validation.getFieldProps('name')}
                        invalid={
                          !!(validation.touched.name && validation.errors.name)
                        }
                      />
                      {validation.touched.name && validation.errors.name && (
                        <FormFeedback>{validation.errors.name}</FormFeedback>
                      )}
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <Label>Email ID</Label>
                      <Input
                        readOnly={isView}
                        {...validation.getFieldProps('email')}
                        invalid={
                          !!(
                            validation.touched.email && validation.errors.email
                          )
                        }
                      />
                      {validation.touched.email && validation.errors.email && (
                        <FormFeedback>{validation.errors.email}</FormFeedback>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <Label>Mobile Number</Label>
                      <Input
                        readOnly={isView}
                        {...validation.getFieldProps('mobile_number')}
                        invalid={
                          !!(
                            validation.touched.mobile_number &&
                            validation.errors.mobile_number
                          )
                        }
                      />
                      {validation.touched.mobile_number &&
                        validation.errors.mobile_number && (
                          <FormFeedback>
                            {validation.errors.mobile_number}
                          </FormFeedback>
                        )}
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <Label>Gender</Label>
                      <Input
                        type="select"
                        disabled={isView}
                        {...validation.getFieldProps('gender')}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </Input>
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <Label>Role</Label>
                      <Input
                        type="select"
                        disabled={isView}
                        {...validation.getFieldProps('role')}
                      >
                        <option value="Staff">Staff</option>
                        <option value="Manager">Manager</option>
                        <option value="Admin">Admin</option>
                      </Input>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3 position-relative w-100">
                      <Label>Password</Label>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        autoComplete="new-password"
                        readOnly={isView}
                        value={validation.values.password || ''}
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        style={{ paddingRight: '40px' }}
                        invalid={
                          !!(
                            validation.touched.password &&
                            validation.errors.password
                          )
                        }
                      />
                      {!isView && (
                        <span
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '12px',
                            top: '68%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            zIndex: 2,
                            color: '#8fa688',
                          }}
                        >
                          <i
                            className={
                              showPassword
                                ? 'mdi mdi-eye-off-outline'
                                : 'mdi mdi-eye-outline'
                            }
                          />
                        </span>
                      )}
                      {validation.touched.password &&
                        validation.errors.password && (
                          <FormFeedback>
                            {validation.errors.password}
                          </FormFeedback>
                        )}
                    </div>
                  </Col>
                </Row>

                {!isView && (
                  <div className="text-end mt-3">
                    <Button color="success" type="submit">
                      {isEdit ? 'Update' : 'Submit'}
                    </Button>
                  </div>
                )}
              </Form>
            </ModalBody>
          </Modal>
        </div>
      </div>
    </>
  );
}

export default EcommerceOrder;
