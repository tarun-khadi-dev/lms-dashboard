// import React, { useEffect, useMemo, useState, useRef } from 'react';
// import { Link } from 'react-router-dom';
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
// import * as Yup from 'yup';
// import { useFormik } from 'formik';
// import Swal from 'sweetalert2';

// import TableContainer from '../../components/Common/TableContainer';
// import Breadcrumbs from '../../components/Common/Breadcrumb';
// import DeleteModal from '../../components/Common/DeleteModal';
// import GlobalLoader from '../../components/Common/GlobalLoader';

// import { get, post, del, axiosApi } from '../../helpers/api_helper';
// import {
//   GET_CONFIG,
//   POST_MANAGE_CARD,
//   UPLOAD_ICON,
//   GET_CARD_ICON,
// } from '../../helpers/url_helper';

// function ManageCards() {
//   document.title = 'Manage Cards | Konzeptes';

//   // --- STATE ---
//   const [modal, setModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [isView, setIsView] = useState(false);
//   const [cardData, setCardData] = useState(null);
//   const [cardList, setCardList] = useState([]);
//   const [deleteModal, setDeleteModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Force image refresh state
//   const [imgVersion, setImgVersion] = useState(Date.now());

//   // Files
//   const [iconFile, setIconFile] = useState(null);
//   const [iconPreview, setIconPreview] = useState(null);

//   const iconInputRef = useRef(null);

//   // --- 1. FETCH DATA ---
//   const fetchCards = async (showLoader = false) => {
//     if (showLoader) setLoading(true);
//     try {
//       const json = await get(`${GET_CONFIG}?mode=admin`);

//       let list = [];
//       if (json.items && json.items.length > 0) {
//         const rawList = json.items[0].list;
//         list =
//           typeof rawList === 'string' ? JSON.parse(rawList) : rawList || [];
//       }
//       setCardList(list);
//     } catch (err) {
//       console.error('Fetch Error:', err);
//     } finally {
//       if (showLoader) setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCards(true);
//   }, []);

//   // --- 2. DELETE ---
//   const handleDeleteCard = async () => {
//     if (cardData && cardData.id) {
//       setDeleteModal(false);
//       setLoading(true);
//       try {
//         await del(`${POST_MANAGE_CARD}?id=${encodeURIComponent(cardData.id)}`);
//         Swal.fire('Deleted!', 'Card removed.', 'success');
//         fetchCards();
//       } catch (err) {
//         Swal.fire('Error', 'Delete failed', 'error');
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   const getImageUrl = (id) => {
//     if (!id) return null;
//     const baseUrl = axiosApi.defaults.baseURL;
//     return `${baseUrl}${GET_CARD_ICON}/${id}?t=${imgVersion}`;
//   };

//   // --- 4. FILE SELECT ---
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const url = URL.createObjectURL(file);
//       setIconFile(file);
//       setIconPreview(url);
//     }
//   };

//   // --- 5. FORMIK (SUBMIT) ---
//   const validation = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       id: cardData?.id || '',
//       label: cardData?.label || '',
//       smLabel: cardData?.smLabel || '',
//     },
//     validationSchema: Yup.object({
//       label: Yup.string().required('Please Enter Title'),
//       smLabel: Yup.string().required('Please Enter Sub-Label'),
//     }),
//     onSubmit: async (values) => {
//       setLoading(true);
//       try {
//         const idToSend = isEdit ? values.id : null;

//         const result = await post(POST_MANAGE_CARD, {
//           id: idToSend,
//           label: values.label,
//           smLabel: values.smLabel,
//         });

//         const savedId = isEdit ? values.id : result.id || result.items?.[0]?.id;

//         if (!savedId) {
//           console.error('Backend Response:', result);
//           throw new Error('No ID returned from server');
//         }

//         const uploadPromises = [];

//         if (iconFile) {
//           uploadPromises.push(
//             axiosApi.post(`${UPLOAD_ICON}/${savedId}`, iconFile, {
//               headers: { 'Content-Type': iconFile.type },
//             })
//           );
//         }

//         if (uploadPromises.length > 0) await Promise.all(uploadPromises);

//         // SUCCESS
//         setImgVersion(Date.now());
//         Swal.fire(isEdit ? 'Updated!' : 'Added!', 'Success', 'success');
//         fetchCards();
//         toggle();
//       } catch (err) {
//         console.error(err);
//         Swal.fire('Error', 'Operation failed', 'error');
//       } finally {
//         setLoading(false);
//       }
//     },
//   });

//   // --- 6. MODAL ---
//   const toggle = () => {
//     setModal(!modal);
//     if (modal) {
//       setCardData(null);
//       setIsEdit(false);
//       setIsView(false);
//       setIconFile(null);
//       setIconPreview(null);
//       validation.resetForm();
//     }
//   };

//   const handleAddClick = () => {
//     setCardData(null);
//     setIsEdit(false);
//     setIsView(false);
//     setModal(true);
//   };

//   const handleEditClick = (row) => {
//     setCardData(row);
//     setIsEdit(true);
//     setIsView(false);
//     setModal(true);
//   };

//   const handleViewClick = (row) => {
//     setCardData(row);
//     setIsEdit(false);
//     setIsView(true);
//     setModal(true);
//   };

//   const onClickDelete = (row) => {
//     setCardData(row);
//     setDeleteModal(true);
//   };

//   // --- 7. COLUMNS ---
//   const columns = useMemo(
//     () => [
//       { Header: 'ID', accessor: 'id', width: 50 },
//       {
//         Header: 'Icon',
//         disableSortBy: true,
//         Cell: (cellProps) => (
//           <img
//             src={getImageUrl(cellProps.row.original.id)}
//             alt="icon"
//             height="40"
//             width="40"
//             style={{
//               objectFit: 'contain',
//               background: '#eee',
//               borderRadius: '4px',
//             }}
//             onError={(e) => (e.target.style.display = 'none')}
//           />
//         ),
//       },
//       { Header: 'Title', accessor: 'label' },
//       { Header: 'Sub-Label', accessor: 'smLabel' },
//       {
//         Header: 'Action',
//         disableSortBy: true,
//         Cell: (cellProps) => (
//           <div className="d-flex justify-content-center align-items-center gap-2">
//             <Link
//               to="#"
//               className="text-primary border p-1 rounded"
//               style={{ borderColor: '#ced4da' }}
//               onClick={() => handleViewClick(cellProps.row.original)}
//             >
//               <i className="mdi mdi-eye font-size-18" />
//             </Link>
//             <Link
//               to="#"
//               className="text-success border p-1 rounded"
//               style={{ borderColor: '#ced4da' }}
//               onClick={() => handleEditClick(cellProps.row.original)}
//             >
//               <i className="mdi mdi-pencil font-size-18" />
//             </Link>
//             <Link
//               to="#"
//               className="text-danger border p-1 rounded"
//               style={{ borderColor: '#f46a6a' }}
//               onClick={() => onClickDelete(cellProps.row.original)}
//             >
//               <i className="mdi mdi-delete font-size-18" />
//             </Link>
//           </div>
//         ),
//       },
//     ],
//     [imgVersion, cardList]
//   );

//   return (
//     <React.Fragment>
//       <GlobalLoader loading={loading} />
//       <DeleteModal
//         show={deleteModal}
//         onDeleteClick={handleDeleteCard}
//         onCloseClick={() => setDeleteModal(false)}
//       />

//       <div className="page-content">
//         <div className="container-fluid">
//           <Breadcrumbs
//             title="Exercise Management"
//             breadcrumbItem="Manage Cards"
//           />
//           <Row>
//             <Col xs="12">
//               <Card>
//                 <CardBody>
//                   <TableContainer
//                     columns={columns}
//                     data={cardList}
//                     isGlobalFilter={true}
//                     isAddOptions={true}
//                     handleOrderClicks={handleAddClick}
//                     addButtonLabel="Add Card"
//                     customPageSize={10}
//                   />
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>

//           <Modal isOpen={modal} toggle={toggle} centered={true} size="lg">
//             <ModalHeader toggle={toggle}>
//               {isView
//                 ? 'View Details'
//                 : isEdit
//                 ? 'Edit Details'
//                 : 'Add New Card'}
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
//                       <Label>Title (Label)</Label>
//                       <Input
//                         name="label"
//                         type="text"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.label || ''}
//                         invalid={
//                           validation.touched.label && validation.errors.label
//                         }
//                         readOnly={isView}
//                       />
//                       {validation.touched.label && validation.errors.label && (
//                         <FormFeedback>{validation.errors.label}</FormFeedback>
//                       )}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Sub-Label (English)</Label>
//                       <Input
//                         name="smLabel"
//                         type="text"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.smLabel || ''}
//                         invalid={
//                           validation.touched.smLabel &&
//                           validation.errors.smLabel
//                         }
//                         readOnly={isView}
//                       />
//                       {validation.touched.smLabel &&
//                         validation.errors.smLabel && (
//                           <FormFeedback>
//                             {validation.errors.smLabel}
//                           </FormFeedback>
//                         )}
//                     </div>
//                   </Col>

//                   <Col md={6}>
//                     {/* ICON BOX ONLY */}
//                     <div className="text-center">
//                       <Label>Icon</Label>
//                       <div
//                         className="border p-2 rounded d-flex align-items-center justify-content-center bg-light mx-auto"
//                         style={{
//                           height: '120px',
//                           width: '100%',
//                           maxWidth: '200px',
//                           cursor: isView ? 'default' : 'pointer',
//                         }}
//                         onClick={() => !isView && iconInputRef.current.click()}
//                       >
//                         {iconPreview ? (
//                           <img
//                             src={iconPreview}
//                             alt="Preview"
//                             style={{
//                               maxHeight: '100%',
//                               maxWidth: '100%',
//                               objectFit: 'contain',
//                             }}
//                           />
//                         ) : cardData?.id ? (
//                           <img
//                             src={getImageUrl(cardData.id)}
//                             alt="Icon"
//                             style={{
//                               maxHeight: '100%',
//                               maxWidth: '100%',
//                               objectFit: 'contain',
//                             }}
//                             onError={(e) => (e.target.style.display = 'none')}
//                           />
//                         ) : (
//                           <div className="text-muted">Upload</div>
//                         )}
//                       </div>
//                       <input
//                         type="file"
//                         ref={iconInputRef}
//                         style={{ display: 'none' }}
//                         accept="image/*"
//                         onChange={handleFileChange}
//                       />
//                     </div>
//                   </Col>
//                 </Row>

//                 <div className="text-end mt-4">
//                   <Button color="secondary" className="me-2" onClick={toggle}>
//                     Close
//                   </Button>
//                   {!isView && (
//                     <Button type="submit" color="success">
//                       {isEdit ? 'Update' : 'Submit'}
//                     </Button>
//                   )}
//                 </div>
//               </Form>
//             </ModalBody>
//           </Modal>
//         </div>
//       </div>
//     </React.Fragment>
//   );
// }

// export default ManageCards;

import React, { useEffect, useState, useRef } from 'react';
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
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Swal from 'sweetalert2';

import Breadcrumbs from '../../components/Common/Breadcrumb';
import DeleteModal from '../../components/Common/DeleteModal';
import GlobalLoader from '../../components/Common/GlobalLoader';

import { get, post, del, axiosApi } from '../../helpers/api_helper';
import {
  GET_CONFIG,
  POST_MANAGE_CARD,
  UPLOAD_ICON,
  GET_CARD_ICON,
} from '../../helpers/url_helper';

function ManageCards() {
  document.title = 'Manage Cards | Konzeptes';

  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [cardData, setCardData] = useState(null);
  const [cardList, setCardList] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imgVersion, setImgVersion] = useState(Date.now());
  const [iconFile, setIconFile] = useState(null);
  const [iconPreview, setIconPreview] = useState(null);
  const [globalFilter, setGlobalFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const iconInputRef = useRef(null);

  const fetchCards = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const json = await get(`${GET_CONFIG}?mode=admin`);
      let list = [];
      if (json.items && json.items.length > 0) {
        const rawList = json.items[0].list;
        list =
          typeof rawList === 'string' ? JSON.parse(rawList) : rawList || [];
      }
      setCardList(list);
    } catch (err) {
      console.error('Fetch Error:', err);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards(true);
  }, []);

  const handleDeleteCard = async () => {
    if (cardData && cardData.id) {
      setDeleteModal(false);
      setLoading(true);
      try {
        await del(`${POST_MANAGE_CARD}?id=${encodeURIComponent(cardData.id)}`);
        Swal.fire('Deleted!', 'Card removed.', 'success');
        fetchCards();
      } catch (err) {
        Swal.fire('Error', 'Delete failed', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const getImageUrl = (id) => {
    if (!id) return null;
    const baseUrl = axiosApi.defaults.baseURL;
    return `${baseUrl}${GET_CARD_ICON}/${id}?t=${imgVersion}`;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIconFile(file);
      setIconPreview(URL.createObjectURL(file));
    }
  };

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      id: cardData?.id || '',
      label: cardData?.label || '',
      smLabel: cardData?.smLabel || '',
    },
    validationSchema: Yup.object({
      label: Yup.string().required('Please Enter Title'),
      smLabel: Yup.string().required('Please Enter Sub-Label'),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const idToSend = isEdit ? values.id : null;
        const result = await post(POST_MANAGE_CARD, {
          id: idToSend,
          label: values.label,
          smLabel: values.smLabel,
        });
        const savedId = isEdit ? values.id : result.id || result.items?.[0]?.id;
        if (!savedId) throw new Error('No ID returned from server');

        if (iconFile) {
          await axiosApi.post(`${UPLOAD_ICON}/${savedId}`, iconFile, {
            headers: { 'Content-Type': iconFile.type },
          });
        }

        setImgVersion(Date.now());
        Swal.fire(isEdit ? 'Updated!' : 'Added!', 'Success', 'success');
        fetchCards();
        toggle();
      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Operation failed', 'error');
      } finally {
        setLoading(false);
      }
    },
  });

  const toggle = () => {
    setModal(!modal);
    if (modal) {
      setCardData(null);
      setIsEdit(false);
      setIsView(false);
      setIconFile(null);
      setIconPreview(null);
      validation.resetForm();
    }
  };

  const handleAddClick = () => {
    setCardData(null);
    setIsEdit(false);
    setIsView(false);
    setModal(true);
  };

  const handleEditClick = (row) => {
    setCardData(row);
    setIsEdit(true);
    setIsView(false);
    setModal(true);
  };

  const handleViewClick = (row) => {
    setCardData(row);
    setIsEdit(false);
    setIsView(true);
    setModal(true);
  };

  // Filter + paginate
  const filteredCards = cardList.filter((c) => {
    if (!globalFilter.trim()) return true;
    const q = globalFilter.toLowerCase();
    return (
      (c.label || '').toLowerCase().includes(q) ||
      (c.smLabel || '').toLowerCase().includes(q) ||
      String(c.id || '').includes(q)
    );
  });

  const totalPages = Math.ceil(filteredCards.length / pageSize);
  const paginatedCards = filteredCards.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <React.Fragment>
      <GlobalLoader loading={loading} />
      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteCard}
        onCloseClick={() => setDeleteModal(false)}
      />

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

        .td-id     { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8fa688; }
        .td-label  { font-weight: 700; color: #1a2518; }
        .td-sublbl { font-size: 12px; color: #4a5e45; }

        .icon-thumb {
          width: 40px; height: 40px;
          object-fit: contain;
          background: #f0f3ee;
          border-radius: 8px;
          border: 1px solid #e2e8de;
          padding: 4px;
        }
        .icon-placeholder {
          width: 40px; height: 40px;
          border-radius: 8px;
          background: #f0f3ee;
          border: 1px solid #e2e8de;
          display: flex; align-items: center; justify-content: center;
          color: #8fa688; font-size: 18px;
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
        .act-btn:hover       { border-color: #4aab63; color: #2e7d45; background: #eaf5ec; }
        .act-btn.danger:hover{ border-color: #e57373; color: #c62828; background: #fdecea; }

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

        /* Icon Upload Box */
        .icon-upload-box {
          height: 120px;
          width: 100%;
          max-width: 200px;
          border: 1.5px dashed #c9d6c4;
          border-radius: 10px;
          background: #f8faf6;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: border-color 0.18s, background 0.18s;
          overflow: hidden;
          margin: 0 auto;
        }
        .icon-upload-box:hover { border-color: #4aab63; background: #eaf5ec; }
        .icon-upload-box img {
          max-height: 100%; max-width: 100%; object-fit: contain;
        }
        .icon-upload-placeholder {
          display: flex; flex-direction: column; align-items: center; gap: 6px;
          color: #8fa688;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
        }
        .icon-upload-placeholder i { font-size: 28px; }
      `}</style>

      <div className="page-content">
        <div className="container-fluid">
          {/* <Breadcrumbs
            title="Exercise Management"
            breadcrumbItem="Manage Cards"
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
                      {/* <h4
                        className="card-title mb-1"
                        style={{
                          fontSize: '16px',
                          fontWeight: '800',
                          color: '#1a2518',
                        }}
                      >
                        Manage Cards
                      </h4> */}
                      <p
                        className="text-muted mb-0"
                        style={{ fontSize: '11px', color: '#8fa688' }}
                      >
                        Configure exercise cards and icons
                      </p>
                    </div>
                    <div className="table-top-right">
                      <div className="search-input-wrap">
                        <i className="mdi mdi-magnify" />
                        <input
                          type="text"
                          placeholder="Search cards..."
                          value={globalFilter}
                          onChange={(e) => {
                            setGlobalFilter(e.target.value);
                            setCurrentPage(1);
                          }}
                        />
                      </div>
                      <button className="add-btn" onClick={handleAddClick}>
                        <i className="mdi mdi-plus" /> Add Card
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
                            <th>Icon</th>
                            <th>Title</th>
                            <th>Sub-Label</th>
                            <th className="th-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedCards.length > 0 ? (
                            paginatedCards.map((card, index) => (
                              <tr key={card.id || index}>
                                <td className="td-id">#{card.id}</td>
                                <td>
                                  {card.id ? (
                                    <img
                                      src={getImageUrl(card.id)}
                                      alt="icon"
                                      className="icon-thumb"
                                      onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display =
                                          'flex';
                                      }}
                                    />
                                  ) : null}
                                  <div
                                    className="icon-placeholder"
                                    style={{
                                      display: card.id ? 'none' : 'flex',
                                    }}
                                  >
                                    <i className="mdi mdi-image-outline" />
                                  </div>
                                </td>
                                <td className="td-label">{card.label}</td>
                                <td className="td-sublbl">{card.smLabel}</td>
                                <td className="td-center">
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'center',
                                      gap: '6px',
                                    }}
                                  >
                                    <div
                                      className="act-btn"
                                      onClick={() => handleViewClick(card)}
                                      title="View"
                                    >
                                      <i className="mdi mdi-eye-outline" />
                                    </div>
                                    <div
                                      className="act-btn"
                                      onClick={() => handleEditClick(card)}
                                      title="Edit"
                                    >
                                      <i className="mdi mdi-pencil-outline" />
                                    </div>
                                    <div
                                      className="act-btn danger"
                                      onClick={() => {
                                        setCardData(card);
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
                                colSpan="5"
                                className="text-center py-5 text-muted"
                              >
                                <p className="mb-0">No cards found.</p>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* ── Pagination ── */}
                  {filteredCards.length > pageSize && (
                    <div className="lms-pagination">
                      <span>
                        Showing {(currentPage - 1) * pageSize + 1}–
                        {Math.min(currentPage * pageSize, filteredCards.length)}{' '}
                        of {filteredCards.length}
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

          {/* ── Add / Edit / View Modal ── */}
          <Modal isOpen={modal} toggle={toggle} centered size="lg">
            <ModalHeader toggle={toggle}>
              {isView
                ? 'View Card Details'
                : isEdit
                ? 'Edit Card'
                : 'Add New Card'}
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
                      <Label>Title (Label)</Label>
                      <Input
                        name="label"
                        type="text"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.label || ''}
                        invalid={
                          !!(
                            validation.touched.label && validation.errors.label
                          )
                        }
                        readOnly={isView}
                      />
                      {validation.touched.label && validation.errors.label && (
                        <FormFeedback>{validation.errors.label}</FormFeedback>
                      )}
                    </div>
                    <div className="mb-3">
                      <Label>Sub-Label</Label>
                      <Input
                        name="smLabel"
                        type="text"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.smLabel || ''}
                        invalid={
                          !!(
                            validation.touched.smLabel &&
                            validation.errors.smLabel
                          )
                        }
                        readOnly={isView}
                      />
                      {validation.touched.smLabel &&
                        validation.errors.smLabel && (
                          <FormFeedback>
                            {validation.errors.smLabel}
                          </FormFeedback>
                        )}
                    </div>
                  </Col>

                  <Col md={6}>
                    <div className="text-center">
                      <Label>Icon</Label>
                      <div
                        className="icon-upload-box"
                        style={{ cursor: isView ? 'default' : 'pointer' }}
                        onClick={() => !isView && iconInputRef.current.click()}
                      >
                        {iconPreview ? (
                          <img src={iconPreview} alt="Preview" />
                        ) : cardData?.id ? (
                          <img
                            src={getImageUrl(cardData.id)}
                            alt="Icon"
                            onError={(e) => (e.target.style.display = 'none')}
                          />
                        ) : (
                          <div className="icon-upload-placeholder">
                            <i className="mdi mdi-cloud-upload-outline" />
                            <span>Click to upload</span>
                          </div>
                        )}
                      </div>
                      <input
                        type="file"
                        ref={iconInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </div>
                  </Col>
                </Row>

                <div className="text-end mt-4">
                  <Button
                    color="secondary"
                    className="me-2 rounded-pill px-4"
                    onClick={toggle}
                  >
                    Close
                  </Button>
                  {!isView && (
                    <Button
                      type="submit"
                      color="success"
                      className="rounded-pill px-4"
                    >
                      {isEdit ? 'Update' : 'Submit'}
                    </Button>
                  )}
                </div>
              </Form>
            </ModalBody>
          </Modal>
        </div>
      </div>
    </React.Fragment>
  );
}

export default ManageCards;
