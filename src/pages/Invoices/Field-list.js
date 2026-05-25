// // import React, { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   Container,
// //   Row,
// //   Col,
// //   Card,
// //   CardBody,
// //   Nav,
// //   NavItem,
// //   NavLink,
// //   Input,
// //   Button,
// //   Table,
// //   Pagination,
// //   PaginationItem,
// //   PaginationLink,
// //   Modal,
// //   ModalHeader,
// //   ModalBody,
// //   ModalFooter,
// //   Label,
// // } from "reactstrap";
// // import classnames from "classnames";
// // import Breadcrumbs from "../../components/Common/Breadcrumb";
// // import Swal from "sweetalert2";

// // // HELPERS
// // import { get, post } from "../../helpers/api_helper";
// // import { GET_FIELD_LIST, MANAGE_FIELD_API } from "../../helpers/url_helper";

// // const FieldManagement = () => {
// //   const [activeTab, setActiveTab] = useState("1");
// //   const [fieldOptions, setFieldOptions] = useState({
// //     grades: [],
// //     languages: [],
// //     curriculums: [],
// //   });

// //   // Modal & Edit State
// //   const [modal, setModal] = useState(false);
// //   const [newValue, setNewValue] = useState("");
// //   const [isEditing, setIsEditing] = useState(null);

// //   // Pagination State
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const pageSize = 5;

// //   const toggleModal = () => {
// //     setModal(!modal);
// //     if (modal) {
// //       setIsEditing(null);
// //       setNewValue("");
// //     }
// //   };

// //   const fetchAllFields = async () => {
// //     try {
// //       const response = await get(GET_FIELD_LIST);
// //       if (response?.items?.[0]) {
// //         const data = response.items[0];
// //         setFieldOptions({
// //           grades:
// //             typeof data.grades === "string" ? JSON.parse(data.grades) : [],
// //           languages:
// //             typeof data.languages === "string"
// //               ? JSON.parse(data.languages)
// //               : [],
// //           curriculums:
// //             typeof data.curriculums === "string"
// //               ? JSON.parse(data.curriculums)
// //               : [],
// //         });
// //       }
// //     } catch (err) {
// //       console.error("Error fetching fields:", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllFields();
// //   }, []);

// //   const getTableInfo = () => {
// //     if (activeTab === "1")
// //       return { name: "Grade", table: "APP_GRADES", list: fieldOptions.grades };
// //     if (activeTab === "2")
// //       return {
// //         name: "Language",
// //         table: "APP_LANGUAGES",
// //         list: fieldOptions.languages,
// //       };
// //     return {
// //       name: "Curriculum",
// //       table: "APP_CURRICULUM",
// //       list: fieldOptions.curriculums,
// //     };
// //   };

// //   const current = getTableInfo();

// //   // Pagination
// //   const indexOfLastItem = currentPage * pageSize;
// //   const indexOfFirstItem = indexOfLastItem - pageSize;
// //   const currentItems = current.list.slice(indexOfFirstItem, indexOfLastItem);
// //   const totalPages = Math.ceil(current.list.length / pageSize);

// //   const handleSave = async () => {
// //     if (!newValue.trim()) return;
// //     try {
// //       const result = await post(MANAGE_FIELD_API, {
// //         action: isEditing ? "UPDATE" : "ADD",
// //         table: current.table,
// //         oldValue: isEditing,
// //         newValue: newValue.trim(),
// //       });

// //       if (result.status === "success") {
// //         toggleModal();
// //         fetchAllFields();
// //         Swal.fire("Saved!", `${current.name} updated.`, "success");
// //       }
// //     } catch (err) {
// //       Swal.fire("Error", "Action failed", "error");
// //     }
// //   };

// //   const handleDelete = async (val) => {
// //     Swal.fire({
// //       title: "Are you sure?",
// //       text: `Delete "${val}"?`,
// //       icon: "warning",
// //       showCancelButton: true,
// //       confirmButtonColor: "#f46a6a",
// //       confirmButtonText: "Yes, delete it!",
// //     }).then(async (result) => {
// //       if (result.isConfirmed) {
// //         try {
// //           await post(MANAGE_FIELD_API, {
// //             action: "DELETE",
// //             table: current.table,
// //             oldValue: val,
// //             newValue: null,
// //           });
// //           fetchAllFields();
// //           Swal.fire("Deleted!", "Field removed.", "success");
// //         } catch (err) {
// //           console.error(err);
// //         }
// //       }
// //     });
// //   };

// //   return (
// //     <div className="page-content">
// //       <Container fluid>
// //         <Breadcrumbs title="Settings" breadcrumbItem="Field Management" />
// //         <Row>
// //           <Col md={3}>
// //             <Card>
// //               <CardBody>
// //                 <Nav pills vertical className="flex-column">
// //                   {["Grade", "Language", "Curriculum"].map((label, idx) => (
// //                     <NavItem key={label}>
// //                       <NavLink
// //                         style={{ cursor: "pointer" }}
// //                         className={classnames({
// //                           active: activeTab === (idx + 1).toString(),
// //                         })}
// //                         onClick={() => {
// //                           setActiveTab((idx + 1).toString());
// //                           setCurrentPage(1);
// //                         }}
// //                       >
// //                         {label}
// //                       </NavLink>
// //                     </NavItem>
// //                   ))}
// //                 </Nav>
// //               </CardBody>
// //             </Card>
// //           </Col>

// //           <Col md={9}>
// //             <Card>
// //               <CardBody>
// //                 <div className="d-flex justify-content-between align-items-center mb-4">
// //                   <h5 className="mb-0">{current.name} List</h5>
// //                   <Button color="success" onClick={toggleModal}>
// //                     <i className="mdi mdi-plus me-1" /> Add {current.name}
// //                   </Button>
// //                 </div>

// //                 <Table
// //                   hover
// //                   responsive
// //                   className="table-centered table-nowrap mb-0"
// //                 >
// //                   <thead className="table-light">
// //                     <tr>
// //                       <th style={{ width: "70px" }}>ID</th>
// //                       <th>{current.name} Name</th>
// //                       <th className="text-end">Action</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {currentItems.map((item, idx) => (
// //                       <tr key={idx}>
// //                         <td>{indexOfFirstItem + idx + 1}</td>
// //                         <td>{item}</td>
// //                         <td className="text-end">
// //                           <div className="d-flex justify-content-end gap-2">
// //                             <Link
// //                               to="#"
// //                               className="text-success border p-1 rounded"
// //                               style={{ borderColor: "#ced4da" }}
// //                               onClick={() => {
// //                                 setIsEditing(item);
// //                                 setNewValue(item);
// //                                 setModal(true);
// //                               }}
// //                             >
// //                               <i className="mdi mdi-pencil font-size-18" />
// //                             </Link>
// //                             <Link
// //                               to="#"
// //                               className="text-danger border p-1 rounded"
// //                               style={{ borderColor: "#f46a6a" }}
// //                               onClick={() => handleDelete(item)}
// //                             >
// //                               <i className="mdi mdi-delete font-size-18" />
// //                             </Link>
// //                           </div>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </Table>

// //                 {/* Pagination Footer */}
// //                 <div className="d-flex justify-content-between align-items-center mt-3">
// //                   <div className="text-muted">
// //                     Showing {indexOfFirstItem + 1} to{" "}
// //                     {Math.min(indexOfLastItem, current.list.length)} of{" "}
// //                     {current.list.length} entries
// //                   </div>
// //                   <Pagination className="pagination-rounded">
// //                     <PaginationItem disabled={currentPage <= 1}>
// //                       <PaginationLink
// //                         previous
// //                         onClick={() => setCurrentPage(currentPage - 1)}
// //                       />
// //                     </PaginationItem>
// //                     {[...Array(totalPages)].map((_, i) => (
// //                       <PaginationItem active={i + 1 === currentPage} key={i}>
// //                         <PaginationLink onClick={() => setCurrentPage(i + 1)}>
// //                           {i + 1}
// //                         </PaginationLink>
// //                       </PaginationItem>
// //                     ))}
// //                     <PaginationItem disabled={currentPage >= totalPages}>
// //                       <PaginationLink
// //                         next
// //                         onClick={() => setCurrentPage(currentPage + 1)}
// //                       />
// //                     </PaginationItem>
// //                   </Pagination>
// //                 </div>
// //               </CardBody>
// //             </Card>
// //           </Col>
// //         </Row>
// //       </Container>

// //       {/* Add/Edit Popup Modal */}
// //       <Modal isOpen={modal} toggle={toggleModal} centered>
// //         <ModalHeader toggle={toggleModal}>
// //           {isEditing ? `Edit ${current.name}` : `Add New ${current.name}`}
// //         </ModalHeader>
// //         <ModalBody>
// //           <div className="mb-3">
// //             <Label>{current.name} Name</Label>
// //             <Input
// //               type="text"
// //               value={newValue}
// //               placeholder={`Enter ${current.name.toLowerCase()} name`}
// //               onChange={(e) => setNewValue(e.target.value)}
// //             />
// //           </div>
// //         </ModalBody>
// //         <ModalFooter>
// //           <Button color="secondary" onClick={toggleModal}>
// //             Cancel
// //           </Button>
// //           <Button color="primary" onClick={handleSave}>
// //             {isEditing ? "Update" : "Save"}
// //           </Button>
// //         </ModalFooter>
// //       </Modal>
// //     </div>
// //   );
// // };

// // export default FieldManagement;

// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   Input,
//   Button,
//   Table,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   ModalFooter,
//   Label,
// } from 'reactstrap';
// import Breadcrumbs from '../../components/Common/Breadcrumb';
// import Swal from 'sweetalert2';

// // HELPERS
// import { get, post } from '../../helpers/api_helper';
// import { GET_FIELD_LIST, MANAGE_FIELD_API } from '../../helpers/url_helper';

// const FieldManagement = () => {
//   const [activeTab, setActiveTab] = useState('1');
//   const [fieldOptions, setFieldOptions] = useState({
//     grades: [],
//     languages: [],
//     curriculums: [],
//   });

//   // Modal & Edit State
//   const [modal, setModal] = useState(false);
//   const [newValue, setNewValue] = useState('');
//   const [isEditing, setIsEditing] = useState(null);

//   // Pagination State
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 5;

//   const toggleModal = () => {
//     setModal(!modal);
//     if (modal) {
//       setIsEditing(null);
//       setNewValue('');
//     }
//   };

//   const fetchAllFields = async () => {
//     try {
//       const response = await get(GET_FIELD_LIST);
//       if (response?.items?.[0]) {
//         const data = response.items[0];
//         setFieldOptions({
//           grades:
//             typeof data.grades === 'string' ? JSON.parse(data.grades) : [],
//           languages:
//             typeof data.languages === 'string'
//               ? JSON.parse(data.languages)
//               : [],
//           curriculums:
//             typeof data.curriculums === 'string'
//               ? JSON.parse(data.curriculums)
//               : [],
//         });
//       }
//     } catch (err) {
//       console.error('Error fetching fields:', err);
//     }
//   };

//   useEffect(() => {
//     fetchAllFields();
//   }, []);

//   const getTableInfo = () => {
//     if (activeTab === '1')
//       return {
//         name: 'Grade',
//         table: 'APP_GRADES',
//         list: fieldOptions.grades,
//         icon: 'ti-school',
//       };
//     if (activeTab === '2')
//       return {
//         name: 'Language',
//         table: 'APP_LANGUAGES',
//         list: fieldOptions.languages,
//         icon: 'ti-language',
//       };
//     return {
//       name: 'Curriculum',
//       table: 'APP_CURRICULUM',
//       list: fieldOptions.curriculums,
//       icon: 'ti-book',
//     };
//   };

//   const current = getTableInfo();

//   // Pagination Logic
//   const totalPages = Math.ceil(current.list.length / pageSize);
//   const paginatedItems = current.list.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize
//   );

//   const handleSave = async () => {
//     if (!newValue.trim()) return;
//     try {
//       const result = await post(MANAGE_FIELD_API, {
//         action: isEditing ? 'UPDATE' : 'ADD',
//         table: current.table,
//         oldValue: isEditing,
//         newValue: newValue.trim(),
//       });

//       if (result.status === 'success') {
//         toggleModal();
//         fetchAllFields();
//         Swal.fire({
//           title: 'Success',
//           text: `${current.name} updated successfully`,
//           icon: 'success',
//           confirmButtonColor: '#2d5a27',
//         });
//       }
//     } catch (err) {
//       Swal.fire('Error', 'Action failed', 'error');
//     }
//   };

//   const handleDelete = async (val) => {
//     Swal.fire({
//       title: 'Are you sure?',
//       text: `Delete "${val}"?`,
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#e05555',
//       confirmButtonText: 'Yes, delete it!',
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           await post(MANAGE_FIELD_API, {
//             action: 'DELETE',
//             table: current.table,
//             oldValue: val,
//             newValue: null,
//           });
//           fetchAllFields();
//           Swal.fire('Deleted!', 'Field removed.', 'success');
//         } catch (err) {
//           console.error(err);
//         }
//       }
//     });
//   };

//   return (
//     <div className="page-content">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600&display=swap');

//         .page-title { font-family: 'DM Serif Display', serif; font-size: 24px; color: #1a1a1a; }
//         .table-card { background: #fff; border-radius: 16px; overflow: hidden; border: none; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }

//         /* Profile Avatar Chip Styles */
//         .admin-chip { display: flex; align-items: center; gap: 8px; padding: 4px 10px 4px 4px; border: 0.5px solid #e8e5e0; border-radius: 20px; cursor: pointer; background: #fff; }
//         .admin-av { width: 26px; height: 26px; border-radius: 50%; background: #4a8a3a; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 600; color: #fff; }
//         .admin-name { font-size: 12px; font-weight: 500; color: #333; }

//         /* Horizontal Tabs */
//         .tabs-row { display: flex; align-items: center; justify-content: space-between; padding: 0 1.5rem; border-bottom: 0.5px solid #f0ede8; background: #fff; }
//         .tab-btn { padding: 14px 20px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; color: #aaa; background: transparent; border: none; border-bottom: 2.5px solid transparent; cursor: pointer; display: flex; align-items: center; gap: 7px; transition: all 0.15s; }
//         .tab-btn.active { color: #2d5a27; border-bottom-color: #2d5a27; }
//         .tab-badge { background: #f0f7ee; color: #2d5a27; font-size: 10px; font-weight: 600; border-radius: 10px; padding: 1px 7px; }
//         .tab-badge.grey { background: #f5f3f0; color: #aaa; }

//         /* Toolbar */
//         .toolbar { padding: 1.25rem 1.5rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 0.5px solid #f5f3f0; }
//         .list-label { font-family: 'DM Serif Display', serif; font-size: 18px; color: #1a1a1a; }
//         .add-btn { height: 36px; background: #2d5a27; border: none; border-radius: 9px; padding: 0 16px; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500; color: #fff; display: flex; align-items: center; gap: 6px; cursor: pointer; }

//         /* Table Design */
//         .custom-lms-table thead th { background: #faf9f7; padding: 12px 1.5rem; font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #aaa; border-bottom: 0.5px solid #f0ede8; }
//         .custom-lms-table tbody td { padding: 14px 1.5rem; font-size: 13px; color: #444; vertical-align: middle; border-bottom: 0.5px solid #f5f3f0; }
//         .id-cell { color: #ccc; font-family: 'JetBrains Mono', monospace; font-size: 12px; }
//         .name-tag { display: inline-flex; align-items: center; background: #f0f7ee; color: #2d5a27; font-size: 12px; font-weight: 500; border-radius: 6px; padding: 3px 10px; }

//         /* Actions */
//         .icon-btn { width: 32px; height: 32px; border-radius: 8px; border: 0.5px solid #e5e2dc; background: #faf9f7; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.12s; }
//         .icon-btn.edit { color: #4a7ed4; }
//         .icon-btn.edit:hover { background: #eef3fb; border-color: #4a7ed4; }
//         .icon-btn.del { color: #e05555; }
//         .icon-btn.del:hover { background: #fdf0f0; border-color: #e05555; }

//         /* Pagination */
//         .pagination-area { padding: 1rem 1.5rem; display: flex; align-items: center; justify-content: space-between; background: #fff; }
//         .pag-btn { width: 30px; height: 30px; border-radius: 7px; border: 0.5px solid #e5e2dc; background: #faf9f7; font-size: 12px; color: #666; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.12s; margin-left: 4px; }
//         .pag-btn.active { background: #2d5a27; color: #fff; border-color: #2d5a27; font-weight: 600; }
//         .pag-btn:disabled { opacity: 0.35; cursor: default; }
//       `}</style>

//       <Container fluid>
//         <div className="d-flex align-items-center justify-content-between mb-4">
//           <div>
//             <div className="page-title">Field Management</div>
//             <div className="text-muted" style={{ fontSize: '12px' }}>
//               Settings /{' '}
//               <span style={{ color: '#555', fontWeight: 500 }}>
//                 Field Management
//               </span>
//             </div>
//           </div>

//           {/* Profile Picture / Admin Chip */}
//           <div className="admin-chip">
//             <div className="admin-av">TK</div>
//             <span className="admin-name">Khadi Tarun</span>
//             <i
//               className="mdi mdi-chevron-down"
//               style={{ fontSize: '14px', color: '#aaa' }}
//             ></i>
//           </div>
//         </div>

//         <Card className="table-card">
//           {/* TABS ROW */}
//           <div className="tabs-row">
//             <div className="d-flex">
//               <button
//                 className={`tab-btn ${activeTab === '1' ? 'active' : ''}`}
//                 onClick={() => {
//                   setActiveTab('1');
//                   setCurrentPage(1);
//                 }}
//               >
//                 <i className="ti ti-school"></i> Grade
//                 <span
//                   className={`tab-badge ${activeTab !== '1' ? 'grey' : ''}`}
//                 >
//                   {fieldOptions.grades.length}
//                 </span>
//               </button>
//               <button
//                 className={`tab-btn ${activeTab === '2' ? 'active' : ''}`}
//                 onClick={() => {
//                   setActiveTab('2');
//                   setCurrentPage(1);
//                 }}
//               >
//                 <i className="ti ti-language"></i> Language
//                 <span
//                   className={`tab-badge ${activeTab !== '2' ? 'grey' : ''}`}
//                 >
//                   {fieldOptions.languages.length}
//                 </span>
//               </button>
//               <button
//                 className={`tab-btn ${activeTab === '3' ? 'active' : ''}`}
//                 onClick={() => {
//                   setActiveTab('3');
//                   setCurrentPage(1);
//                 }}
//               >
//                 <i className="ti ti-book"></i> Curriculum
//                 <span
//                   className={`tab-badge ${activeTab !== '3' ? 'grey' : ''}`}
//                 >
//                   {fieldOptions.curriculums.length}
//                 </span>
//               </button>
//             </div>
//           </div>

//           {/* TOOLBAR */}
//           <div className="toolbar">
//             <span className="list-label">{current.name} List</span>
//             <div className="d-flex align-items-center gap-3">
//               <div className="search-wrap position-relative">
//                 <i
//                   className="mdi mdi-magnify position-absolute"
//                   style={{
//                     left: '10px',
//                     top: '50%',
//                     transform: 'translateY(-50%)',
//                     color: '#bbb',
//                   }}
//                 ></i>
//                 <Input
//                   type="text"
//                   placeholder="Search…"
//                   className="bg-light border-0 ps-5"
//                   style={{
//                     height: '36px',
//                     borderRadius: '9px',
//                     fontSize: '13px',
//                     width: '200px',
//                   }}
//                 />
//               </div>
//               <button className="add-btn" onClick={toggleModal}>
//                 <i className="mdi mdi-plus"></i>
//                 <span>Add {current.name}</span>
//               </button>
//             </div>
//           </div>

//           {/* TABLE */}
//           <div className="table-responsive">
//             <Table className="custom-lms-table mb-0">
//               <thead>
//                 <tr>
//                   <th style={{ width: '80px' }}>ID</th>
//                   <th>Name</th>
//                   <th className="text-end">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginatedItems.length > 0 ? (
//                   paginatedItems.map((item, idx) => (
//                     <tr key={idx}>
//                       <td className="id-cell">
//                         #{(currentPage - 1) * pageSize + idx + 1}
//                       </td>
//                       <td>
//                         <span className="name-tag">{item}</span>
//                       </td>
//                       <td>
//                         <div className="d-flex justify-content-end gap-2">
//                           <button
//                             className="icon-btn edit"
//                             onClick={() => {
//                               setIsEditing(item);
//                               setNewValue(item);
//                               setModal(true);
//                             }}
//                           >
//                             <i className="mdi mdi-pencil-outline"></i>
//                           </button>
//                           <button
//                             className="icon-btn del"
//                             onClick={() => handleDelete(item)}
//                           >
//                             <i className="mdi mdi-trash-can-outline"></i>
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="3" className="text-center py-5 text-muted">
//                       No entries found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>

//           {/* PAGINATION */}
//           <div className="pagination-area">
//             <span className="text-muted" style={{ fontSize: '11px' }}>
//               Showing {(currentPage - 1) * pageSize + 1}–
//               {Math.min(currentPage * pageSize, current.list.length)} of{' '}
//               {current.list.length} entries
//             </span>
//             <div className="d-flex">
//               <button
//                 className="pag-btn"
//                 disabled={currentPage === 1}
//                 onClick={() => setCurrentPage((p) => p - 1)}
//               >
//                 <i className="mdi mdi-chevron-left"></i>
//               </button>
//               {[...Array(totalPages)].map((_, i) => (
//                 <button
//                   key={i}
//                   className={`pag-btn ${currentPage === i + 1 ? 'active' : ''}`}
//                   onClick={() => setCurrentPage(i + 1)}
//                 >
//                   {i + 1}
//                 </button>
//               ))}
//               <button
//                 className="pag-btn"
//                 disabled={currentPage === totalPages}
//                 onClick={() => setCurrentPage((p) => p + 1)}
//               >
//                 <i className="mdi mdi-chevron-right"></i>
//               </button>
//             </div>
//           </div>
//         </Card>
//       </Container>

//       {/* MODAL */}
//       <Modal isOpen={modal} toggle={toggleModal} centered>
//         <ModalHeader toggle={toggleModal} className="border-0 pb-0">
//           <span style={{ fontFamily: 'DM Serif Display', fontSize: '20px' }}>
//             {isEditing ? `Edit ${current.name}` : `Add New ${current.name}`}
//           </span>
//         </ModalHeader>
//         <ModalBody>
//           <div className="mb-3">
//             <Label
//               className="text-muted"
//               style={{ fontSize: '12px', fontWeight: 600 }}
//             >
//               {current.name} Name
//             </Label>
//             <Input
//               type="text"
//               value={newValue}
//               placeholder={`Enter ${current.name.toLowerCase()} name`}
//               onChange={(e) => setNewValue(e.target.value)}
//               className="rounded-3 border-light p-2"
//             />
//           </div>
//         </ModalBody>
//         <ModalFooter className="border-0 pt-0">
//           <Button
//             color="light"
//             onClick={toggleModal}
//             className="rounded-pill px-4"
//           >
//             Cancel
//           </Button>
//           <Button
//             color="success"
//             onClick={handleSave}
//             className="rounded-pill px-4"
//             style={{ background: '#2d5a27', border: 'none' }}
//           >
//             {isEditing ? 'Update' : 'Save'}
//           </Button>
//         </ModalFooter>
//       </Modal>
//     </div>
//   );
// };

// export default FieldManagement;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Input,
  Button,
  Table,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
} from 'reactstrap';
import Swal from 'sweetalert2';

// HELPERS
import { get, post } from '../../helpers/api_helper';
import { GET_FIELD_LIST, MANAGE_FIELD_API } from '../../helpers/url_helper';

const FieldManagement = () => {
  const [activeTab, setActiveTab] = useState('1');
  const [fieldOptions, setFieldOptions] = useState({
    grades: [],
    languages: [],
    curriculums: [],
  });

  // Modal & Edit State
  const [modal, setModal] = useState(false);
  const [newValue, setNewValue] = useState('');
  const [isEditing, setIsEditing] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const toggleModal = () => {
    setModal(!modal);
    if (modal) {
      setIsEditing(null);
      setNewValue('');
    }
  };

  const fetchAllFields = async () => {
    try {
      const response = await get(GET_FIELD_LIST);
      if (response?.items?.[0]) {
        const data = response.items[0];
        setFieldOptions({
          grades:
            typeof data.grades === 'string' ? JSON.parse(data.grades) : [],
          languages:
            typeof data.languages === 'string'
              ? JSON.parse(data.languages)
              : [],
          curriculums:
            typeof data.curriculums === 'string'
              ? JSON.parse(data.curriculums)
              : [],
        });
      }
    } catch (err) {
      console.error('Error fetching fields:', err);
    }
  };

  useEffect(() => {
    fetchAllFields();
  }, []);

  const getTableInfo = () => {
    if (activeTab === '1')
      return { name: 'Grade', table: 'APP_GRADES', list: fieldOptions.grades };
    if (activeTab === '2')
      return {
        name: 'Language',
        table: 'APP_LANGUAGES',
        list: fieldOptions.languages,
      };
    return {
      name: 'Curriculum',
      table: 'APP_CURRICULUM',
      list: fieldOptions.curriculums,
    };
  };

  const current = getTableInfo();

  // Pagination Logic
  const totalPages = Math.ceil(current.list.length / pageSize);
  const paginatedItems = current.list.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSave = async () => {
    if (!newValue.trim()) return;
    try {
      const result = await post(MANAGE_FIELD_API, {
        action: isEditing ? 'UPDATE' : 'ADD',
        table: current.table,
        oldValue: isEditing,
        newValue: newValue.trim(),
      });

      if (result.status === 'success') {
        toggleModal();
        fetchAllFields();
        Swal.fire({
          title: 'Saved!',
          text: `${current.name} updated.`,
          icon: 'success',
          confirmButtonColor: '#2e7d45',
        });
      }
    } catch (err) {
      Swal.fire('Error', 'Action failed', 'error');
    }
  };

  const handleDelete = async (val) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete "${val}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e57373',
      confirmButtonText: 'Delete',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await post(MANAGE_FIELD_API, {
            action: 'DELETE',
            table: current.table,
            oldValue: val,
            newValue: null,
          });
          fetchAllFields();
          Swal.fire('Deleted!', 'Field removed.', 'success');
        } catch (err) {
          console.error(err);
        }
      }
    });
  };

  return (
    <div className="page-content">
      <style>{`
        .table-card-body { padding: 0 !important; }

        /* Horizontal Tabs Styling */
        .tabs-header {
          display: flex;
          background: #f8faf6;
          padding: 0 26px;
          border-bottom: 1px solid #e2e8de;
        }
        .tab-btn {
          padding: 14px 20px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #8fa688;
          background: transparent;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .tab-btn.active {
          color: #2e7d45;
          border-bottom-color: #2e7d45;
        }
        .tab-badge {
          background: #e2e8de;
          color: #4a5e45;
          font-size: 9px;
          padding: 2px 6px;
          border-radius: 100px;
        }
        .tab-btn.active .tab-badge {
          background: #2e7d45;
          color: #fff;
        }

        /* Toolbar Styling */
        .table-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding: 20px 26px 16px;
          border-bottom: 1px solid #e2e8de;
          flex-wrap: wrap;
          gap: 12px;
        }
        .list-title {
          font-size: 16px;
          font-weight: 800;
          color: #1a2518;
          margin-bottom: 2px;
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

        /* Table Styling */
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
        }
        .custom-lms-table tbody tr:last-child { border-bottom: none; }
        .custom-lms-table tbody tr:hover { background: #eaf5ec; }
        .custom-lms-table td {
          padding: 13px 26px;
          font-size: 13px;
          vertical-align: middle;
          border-top: none;
        }

        .td-id { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-label { font-weight: 700; color: #1a2518; }

        /* Action Buttons */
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
        .act-btn.danger:hover { border-color: #e57373; color: #c62828; background: #fdecea; }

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

      <Container fluid>
        <Card
          className="border-0 shadow-sm overflow-hidden"
          style={{ borderRadius: '14px' }}
        >
          <CardBody className="table-card-body">
            {/* ── Tabs ── */}
            <div className="tabs-header">
              <button
                className={`tab-btn ${activeTab === '1' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('1');
                  setCurrentPage(1);
                }}
              >
                Grades{' '}
                <span className="tab-badge">{fieldOptions.grades.length}</span>
              </button>
              <button
                className={`tab-btn ${activeTab === '2' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('2');
                  setCurrentPage(1);
                }}
              >
                Languages{' '}
                <span className="tab-badge">
                  {fieldOptions.languages.length}
                </span>
              </button>
              <button
                className={`tab-btn ${activeTab === '3' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('3');
                  setCurrentPage(1);
                }}
              >
                Curriculums{' '}
                <span className="tab-badge">
                  {fieldOptions.curriculums.length}
                </span>
              </button>
            </div>

            {/* ── Toolbar ── */}
            <div className="table-top">
              <div>
                <h4 className="list-title">{current.name} List</h4>
                <p
                  className="text-muted mb-0"
                  style={{ fontSize: '11px', color: '#8fa688' }}
                >
                  {current.list.length} option
                  {current.list.length === 1 ? '' : 's'} configured
                </p>
              </div>
              <button className="add-btn" onClick={toggleModal}>
                <i className="mdi mdi-plus" /> Add {current.name}
              </button>
            </div>

            {/* ── Table ── */}
            <div className="table-responsive">
              <Table className="custom-lms-table table-borderless mb-0">
                <thead>
                  <tr>
                    <th style={{ width: '80px' }}>ID</th>
                    <th>{current.name} Name</th>
                    <th className="text-end" style={{ width: '120px' }}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedItems.length > 0 ? (
                    paginatedItems.map((item, idx) => (
                      <tr key={idx}>
                        <td className="td-id">
                          #{(currentPage - 1) * pageSize + idx + 1}
                        </td>
                        <td className="td-label">{item}</td>
                        <td>
                          <div className="d-flex justify-content-end gap-2">
                            <div
                              className="act-btn"
                              onClick={() => {
                                setIsEditing(item);
                                setNewValue(item);
                                setModal(true);
                              }}
                              title="Edit"
                            >
                              <i className="mdi mdi-pencil-outline" />
                            </div>
                            <div
                              className="act-btn danger"
                              onClick={() => handleDelete(item)}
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
                      <td colSpan="3" className="text-center py-5 text-muted">
                        No {current.name.toLowerCase()} items found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>

            {/* ── Pagination ── */}
            {current.list.length > pageSize && (
              <div className="lms-pagination">
                <span>
                  Showing {(currentPage - 1) * pageSize + 1}–
                  {Math.min(currentPage * pageSize, current.list.length)} of{' '}
                  {current.list.length}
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
                      if (idx > 0 && p - arr[idx - 1] > 1) acc.push('...');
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
      </Container>

      {/* ── Modal ── */}
      <Modal isOpen={modal} toggle={toggleModal} centered>
        <ModalHeader toggle={toggleModal} className="border-0 pb-0">
          <span style={{ fontWeight: 800, fontSize: '16px', color: '#1a2518' }}>
            {isEditing ? `Edit ${current.name}` : `Add New ${current.name}`}
          </span>
        </ModalHeader>
        <ModalBody>
          <div className="mb-3">
            <Label
              style={{
                fontFamily: 'JetBrains Mono',
                fontSize: '10px',
                textTransform: 'uppercase',
                color: '#8fa688',
              }}
            >
              {current.name} Name
            </Label>
            <Input
              type="text"
              value={newValue}
              placeholder={`Enter ${current.name.toLowerCase()} name`}
              onChange={(e) => setNewValue(e.target.value)}
              className="rounded-3 border-light"
            />
          </div>
        </ModalBody>
        <ModalFooter className="border-0 pt-0">
          <Button
            color="secondary"
            onClick={toggleModal}
            className="rounded-pill px-4"
          >
            Cancel
          </Button>
          <Button
            color="success"
            onClick={handleSave}
            className="rounded-pill px-4"
            style={{ background: '#2e7d45', border: 'none' }}
          >
            {isEditing ? 'Update' : 'Save'}
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default FieldManagement;
