// import React, { useEffect, useState, useMemo, useCallback } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import {
//   Card,
//   CardBody,
//   Col,
//   Container,
//   Row,
//   Button,
//   Spinner,
//   Label,
//   Input,
// } from "reactstrap";
// import Swal from "sweetalert2";
// import Breadcrumbs from "../../components/Common/Breadcrumb";
// import TableContainer from "../../components/Common/TableContainer";
// import { get, del } from "../../helpers/api_helper";
// import {
//   GET_ACTIVITY_LIST,
//   DELETE_ACTIVITY,
//   GET_ACTIVITY_DETAIL_JSON,
//   GET_FIELD_LIST,
// } from "../../helpers/url_helper";

// const InvoicesList = () => {
//   const navigate = useNavigate();
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Filter States
//   const [gradeFilter, setGradeFilter] = useState("All");
//   const [langFilter, setLangFilter] = useState("All");
//   const [currFilter, setCurrFilter] = useState("All");

//   const [fieldOptions, setFieldOptions] = useState({
//     grades: [],
//     languages: [],
//     curriculums: [],
//   });

//   // Fetch the filter options from the metadata tables
//   useEffect(() => {
//     const fetchFields = async () => {
//       try {
//         const response = await get(GET_FIELD_LIST);
//         if (response && response.items && response.items.length > 0) {
//           const data = response.items[0];
//           setFieldOptions({
//             // Use JSON.parse because ORDS returns these as strings
//             grades:
//               typeof data.grades === "string" ? JSON.parse(data.grades) : [],
//             languages:
//               typeof data.languages === "string"
//                 ? JSON.parse(data.languages)
//                 : [],
//             curriculums:
//               typeof data.curriculums === "string"
//                 ? JSON.parse(data.curriculums)
//                 : [],
//           });
//         }
//       } catch (err) {
//         console.error("Error fetching filter options:", err);
//       }
//     };
//     fetchFields();
//   }, []);

//   const loadData = useCallback(async () => {
//     setLoading(true);
//     try {
//       // 1. Build the query string using the state values
//       const queryParams = new URLSearchParams({
//         grade: gradeFilter,
//         language: langFilter,
//         curriculum: currFilter,
//       }).toString();

//       // 2. Fetch from your updated PL/SQL API
//       const rawTextResponse = await get(`${GET_ACTIVITY_LIST}?${queryParams}`, {
//         transformResponse: [(data) => data],
//       });

//       // 3. Clean and Parse (Same logic as your previous version)
//       let cleanJsonText = rawTextResponse.replace(/[\r\n\t]+/g, "");
//       const parsedResponse = JSON.parse(cleanJsonText);
//       const apiItems = parsedResponse.items || [];
//       const processedData = apiItems.map((item) => {
//         // 1. Parse the JSON body safely
//         let parsedBody =
//           item.data_json && typeof item.data_json === "object"
//             ? item.data_json
//             : {};

//         // 2. DEFINE displayPreview LOGIC HERE (Fixes the ReferenceError)
//         let displayPreview = "No Content";

//         if (item.activity_type === "match") {
//           displayPreview = parsedBody?.text
//             ? parsedBody.text.substring(0, 50) + "..."
//             : "No Content";
//         } else if (
//           item.activity_type === "sequence" ||
//           item.activity_type === "completeWord"
//         ) {
//           if (parsedBody?.text) {
//             const firstLine = parsedBody.text.split("\n")[0] || "";
//             displayPreview = firstLine.substring(0, 50) + "...";
//           }
//         } else if (parsedBody?.questions?.length > 0) {
//           const first = parsedBody.questions[0];
//           displayPreview = first?.qText || first?.question || "MCQ Content";
//         }

//         // 3. Return the mapped object
//         return {
//           ...item,
//           id: item.id,
//           card_id: item.card_id,
//           label: item.label,
//           type: item.activity_type,
//           btnLabel: item.btn_label,
//           title: parsedBody?.title || item.label,
//           display_question: displayPreview, // Now defined!
//           full_details: parsedBody,
//           grade: item.grade || "N/A",
//           language: item.language || "N/A",
//           curriculum: item.curriculum || "N/A",
//         };
//       });

//       setData(processedData);
//     } catch (error) {
//       console.error("Fetch Error:", error);
//       Swal.fire("Error", "Failed to fetch filtered data", "error");
//     } finally {
//       setLoading(false);
//     }
//   }, [gradeFilter, langFilter, currFilter]); // This triggers a re-fetch when filters change

//   useEffect(() => {
//     loadData();
//   }, [loadData]);

//   // const handleAction = (rowData, isReadOnly = false) => {
//   //   let questionsForForm = [];

//   //   // Use full_details if available, otherwise fallback to the row itself
//   //   const contentSource = rowData.full_details || rowData;
//   //   const matchTextForForm = contentSource.text || "";

//   //   if (rowData.type === "mcq" && contentSource.questions) {
//   //     questionsForForm = contentSource.questions.map((q) => {
//   //       let rawOptionsArray =
//   //         typeof q.options === "string"
//   //           ? q.options.split("\n")
//   //           : Array.isArray(q.options)
//   //           ? q.options
//   //           : [];

//   //       const correctIndex = rawOptionsArray.findIndex((opt) =>
//   //         String(opt).trim().startsWith("*"),
//   //       );

//   //       const cleanOptions = rawOptionsArray.map((opt) =>
//   //         String(opt).replace(/\*/g, "").trim(),
//   //       );

//   //       while (cleanOptions.length < 4) cleanOptions.push("");

//   //       return {
//   //         question: q.qText || q.question || "",
//   //         answers: cleanOptions.slice(0, 4),
//   //         correct_answer: correctIndex > -1 ? correctIndex.toString() : "0",
//   //       };
//   //     });
//   //   }

//   //   const editDataPayload = {
//   //     ...rowData, // Pass all metadata (grade, language, etc.)
//   //     id: rowData.id,
//   //     card_id: rowData.card_id,
//   //     label: rowData.label,
//   //     type: rowData.type,
//   //     data: {
//   //       title: rowData.title || contentSource.title || "",
//   //       text: matchTextForForm,
//   //       questions:
//   //         questionsForForm.length > 0
//   //           ? questionsForForm
//   //           : [
//   //               {
//   //                 question: "",
//   //                 answers: ["", "", "", ""],
//   //                 correct_answer: "0",
//   //               },
//   //             ],
//   //     },
//   //     readOnly: isReadOnly,
//   //   };

//   //   navigate("/Exercise-detail", { state: { editData: editDataPayload } });
//   // };

//   const handleAction = async (rowData, isReadOnly = false) => {
//     setLoading(true);
//     try {
//       // 1. Fetch the specific JSON content for this activity ID
//       // GET_ACTIVITY_DETAIL_JSON should be "/admin/list-detail"
//       const detailResponse = await get(
//         `${GET_ACTIVITY_DETAIL_JSON}/${rowData.id}`,
//       );

//       // 2. The detailResponse is the parsed data_json from your ORDS detail API
//       const contentSource = detailResponse || {};
//       const matchTextForForm = contentSource.text || "";
//       let questionsForForm = [];

//       // 3. Process MCQ options specifically for the form structure
//       if (rowData.type === "mcq" && contentSource.questions) {
//         questionsForForm = contentSource.questions.map((q) => {
//           let rawOptionsArray = Array.isArray(q.options)
//             ? q.options
//             : typeof q.options === "string"
//             ? q.options.split("\n")
//             : [];

//           const correctIndex = rawOptionsArray.findIndex((opt) =>
//             String(opt).trim().startsWith("*"),
//           );

//           const cleanOptions = rawOptionsArray.map((opt) =>
//             String(opt).replace(/\*/g, "").trim(),
//           );

//           while (cleanOptions.length < 4) cleanOptions.push("");

//           return {
//             question: q.qText || q.question || "",
//             answers: cleanOptions.slice(0, 4),
//             correct_answer: correctIndex > -1 ? correctIndex.toString() : "0",
//           };
//         });
//       }

//       // 4. Construct the payload for the Detail/Edit page
//       // const editDataPayload = {
//       //   ...rowData,
//       //   data: {
//       //     title: contentSource.title || rowData.label || "",
//       //     text: matchTextForForm,
//       //     questions:
//       //       questionsForForm.length > 0
//       //         ? questionsForForm
//       //         : [
//       //             {
//       //               question: "",
//       //               answers: ["", "", "", ""],
//       //               correct_answer: "0",
//       //             },
//       //           ],
//       //   },
//       //   readOnly: isReadOnly,
//       // };
//       // 4. Construct the payload for the Detail/Edit page
//       const editDataPayload = {
//         ...rowData,
//         data_json: detailResponse, // <-- ADD THIS LINE: Overwrite the truncated list JSON with the full Detail JSON
//         data: {
//           title: contentSource.title || rowData.label || "",
//           text: matchTextForForm,
//           questions:
//             questionsForForm.length > 0
//               ? questionsForForm
//               : [
//                   {
//                     question: "",
//                     answers: ["", "", "", ""],
//                     correct_answer: "0",
//                   },
//                 ],
//         },
//         readOnly: isReadOnly,
//       };

//       // 5. Navigate to the detail page with the full data
//       navigate("/Exercise-detail", { state: { editData: editDataPayload } });
//     } catch (error) {
//       console.error("Detail Fetch Error:", error);
//       Swal.fire("Error", "Could not load exercise details.", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = (id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Delete",
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         await del(`${DELETE_ACTIVITY}/${id}`);
//         loadData();
//       }
//     });
//   };

//   // const columns = useMemo(
//   //   () => [
//   //     // { Header: "ID", accessor: "id" },
//   //     // { Header: "Grade", accessor: "grade" },
//   //     // { Header: "Language", accessor: "language" },
//   //     // { Header: "Curriculum", accessor: "curriculum" },
//   //     // { Header: "Label", accessor: "label" },
//   //     { Header: "ID", accessor: "id" },
//   //     { Header: "Grade", accessor: "grade" }, // New Column
//   //     { Header: "Language", accessor: "language" }, // New Column
//   //     { Header: "Curriculum", accessor: "curriculum" }, // New Column
//   //     { Header: "Type", accessor: "type" },
//   //     { Header: "Label", accessor: "label" },
//   //     {
//   //       Header: "Action",
//   //       Cell: (cellProps) => {
//   //         const rowData = cellProps.row.original;
//   //         return (
//   //           <div className="d-flex gap-2">
//   //             <Link
//   //               to="#"
//   //               className="text-primary"
//   //               onClick={() =>
//   //                 navigate("/invoices-detail", {
//   //                   state: { editData: { ...rowData, readOnly: true } },
//   //                 })
//   //               }
//   //             >
//   //               <i className="mdi mdi-eye font-size-18" />
//   //             </Link>
//   //             <Link
//   //               to="#"
//   //               className="text-success"
//   //               onClick={() =>
//   //                 navigate("/invoices-detail", { state: { editData: rowData } })
//   //               }
//   //             >
//   //               <i className="mdi mdi-pencil font-size-18" />
//   //             </Link>
//   //             <Link
//   //               to="#"
//   //               className="text-danger"
//   //               onClick={() => handleDelete(rowData.id)}
//   //             >
//   //               <i className="mdi mdi-delete font-size-18" />
//   //             </Link>
//   //           </div>
//   //         );
//   //       },
//   //     },
//   //   ],
//   //   [],
//   // );

//   const columns = useMemo(
//     () => [
//       { Header: "ID", accessor: "id" },
//       { Header: "Grade", accessor: "grade" },
//       { Header: "Language", accessor: "language" },
//       { Header: "Curriculum", accessor: "curriculum" },
//       { Header: "Label", accessor: "label" },
//       {
//         Header: "Action",
//         Cell: (cellProps) => {
//           const rowData = cellProps.row.original;
//           return (
//             <div className="d-flex justify-content-center align-items-center gap-2">
//               <Link
//                 to="#"
//                 className="text-primary border p-1 rounded"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   handleAction(rowData, true); // View Mode
//                 }}
//               >
//                 <i className="mdi mdi-eye font-size-18" />
//               </Link>
//               <Link
//                 to="#"
//                 className="text-success border p-1 rounded"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   handleAction(rowData, false); // Edit Mode
//                 }}
//               >
//                 <i className="mdi mdi-pencil font-size-18" />
//               </Link>
//               <Link
//                 to="#"
//                 className="text-danger border p-1 rounded"
//                 onClick={() => handleDelete(rowData.id)}
//               >
//                 <i className="mdi mdi-delete font-size-18" />
//               </Link>
//             </div>
//           );
//         },
//       },
//     ],
//     [data], // Add data as a dependency here!
//   );

//   return (
//     <div className="page-content">
//       <Container fluid>
//         <Breadcrumbs title="Admin" breadcrumbItem="Activity Dashboard" />
//         <Card>
//           <CardBody>
//             {/* <Row className="mb-4">
//               <Col md={3}>
//                 <Label>Grade</Label>
//                 <Input
//                   type="select"
//                   value={gradeFilter}
//                   onChange={(e) => setGradeFilter(e.target.value)}
//                 >
//                   <option value="All">All Grades</option>
//                   <option value="Primary 1">Primary 1</option>
//                   <option value="Primary 2">Primary 2</option>
//                   <option value="Primary 3">Primary 3</option>
//                   {}
//                 </Input>
//               </Col>
//               <Col md={3}>
//                 <Label>Language</Label>
//                 <Input
//                   type="select"
//                   value={langFilter}
//                   onChange={(e) => setLangFilter(e.target.value)}
//                 >
//                   <option value="All">All Languages</option>
//                   <option value="Hindi">Hindi</option>
//                   <option value="German">German</option>
//                   <option value="French">French</option>
//                 </Input>
//               </Col>
//               <Col md={3}>
//                 <Label>Curriculum</Label>
//                 <Input
//                   type="select"
//                   value={currFilter}
//                   onChange={(e) => setCurrFilter(e.target.value)}
//                 >
//                   <option value="All">All Curriculums</option>
//                   <option value="MOE">MOE</option>
//                   <option value="IGCSE">IGCSE</option>
//                   <option value="IB">IB</option>
//                   <option value="CBSE">CBSE</option>
//                 </Input>
//               </Col>
//               <Col md={3} className="d-flex align-items-end">
//                 <Button
//                   color="primary"
//                   className="w-100"
//                   onClick={() => navigate("/Exercise-detail")}
//                 >
//                   + Add Activity
//                 </Button>
//               </Col>
//             </Row> */}
//             <Row className="mb-4">
//               {/* Grade Filter */}
//               <Col md={3}>
//                 <Label>Grade</Label>
//                 <Input
//                   type="select"
//                   value={gradeFilter}
//                   onChange={(e) => setGradeFilter(e.target.value)}
//                 >
//                   <option value="All">All Grades</option>
//                   {fieldOptions.grades?.map((grade, index) => (
//                     <option key={index} value={grade}>
//                       {grade}
//                     </option>
//                   ))}
//                 </Input>
//               </Col>

//               {/* Language Filter */}
//               <Col md={3}>
//                 <Label>Language</Label>
//                 <Input
//                   type="select"
//                   value={langFilter}
//                   onChange={(e) => setLangFilter(e.target.value)}
//                 >
//                   <option value="All">All Languages</option>
//                   {fieldOptions.languages?.map((lang, index) => (
//                     <option key={index} value={lang}>
//                       {lang}
//                     </option>
//                   ))}
//                 </Input>
//               </Col>

//               {/* Curriculum Filter */}
//               <Col md={3}>
//                 <Label>Curriculum</Label>
//                 <Input
//                   type="select"
//                   value={currFilter}
//                   onChange={(e) => setCurrFilter(e.target.value)}
//                 >
//                   <option value="All">All Curriculums</option>
//                   {fieldOptions.curriculums?.map((curr, index) => (
//                     <option key={index} value={curr}>
//                       {curr}
//                     </option>
//                   ))}
//                 </Input>
//               </Col>

//               <Col md={3} className="d-flex align-items-end">
//                 <Button
//                   color="primary"
//                   className="w-100"
//                   onClick={() => navigate("/Exercise-detail")}
//                 >
//                   + Add Activity
//                 </Button>
//               </Col>
//             </Row>
//             {loading ? (
//               <div className="text-center py-5">
//                 <Spinner color="primary" />
//               </div>
//             ) : (
//               <TableContainer
//                 columns={columns}
//                 data={data}
//                 isGlobalFilter={true}
//                 customPageSize={10}
//               />
//             )}
//           </CardBody>
//         </Card>
//       </Container>
//     </div>
//   );
// };

// export default InvoicesList;

import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Label,
  Input,
  Table,
} from 'reactstrap';
import Swal from 'sweetalert2';
import Breadcrumbs from '../../components/Common/Breadcrumb';
import GlobalLoader from '../../components/Common/GlobalLoader';
import { get, del } from '../../helpers/api_helper';
import {
  GET_ACTIVITY_LIST,
  DELETE_ACTIVITY,
  GET_ACTIVITY_DETAIL_JSON,
  GET_FIELD_LIST,
} from '../../helpers/url_helper';

const InvoicesList = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [gradeFilter, setGradeFilter] = useState('All');
  const [langFilter, setLangFilter] = useState('All');
  const [currFilter, setCurrFilter] = useState('All');
  const [fieldOptions, setFieldOptions] = useState({
    grades: [],
    languages: [],
    curriculums: [],
  });

  const [globalFilter, setGlobalFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    const fetchFields = async () => {
      try {
        const response = await get(GET_FIELD_LIST);
        if (response?.items?.length > 0) {
          const d = response.items[0];
          setFieldOptions({
            grades: typeof d.grades === 'string' ? JSON.parse(d.grades) : [],
            languages:
              typeof d.languages === 'string' ? JSON.parse(d.languages) : [],
            curriculums:
              typeof d.curriculums === 'string'
                ? JSON.parse(d.curriculums)
                : [],
          });
        }
      } catch (err) {
        console.error('Error fetching filter options:', err);
      }
    };
    fetchFields();
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        grade: gradeFilter,
        language: langFilter,
        curriculum: currFilter,
      }).toString();

      const rawTextResponse = await get(`${GET_ACTIVITY_LIST}?${queryParams}`, {
        transformResponse: [(data) => data],
      });

      let cleanJsonText = rawTextResponse.replace(/[\r\n\t]+/g, '');
      const parsedResponse = JSON.parse(cleanJsonText);
      const apiItems = parsedResponse.items || [];

      const processedData = apiItems.map((item) => {
        let parsedBody =
          item.data_json && typeof item.data_json === 'object'
            ? item.data_json
            : {};
        let displayPreview = 'No Content';

        if (item.activity_type === 'match') {
          displayPreview = parsedBody?.text
            ? parsedBody.text.substring(0, 50) + '...'
            : 'No Content';
        } else if (
          item.activity_type === 'sequence' ||
          item.activity_type === 'completeWord'
        ) {
          if (parsedBody?.text) {
            const firstLine = parsedBody.text.split('\n')[0] || '';
            displayPreview = firstLine.substring(0, 50) + '...';
          }
        } else if (parsedBody?.questions?.length > 0) {
          const first = parsedBody.questions[0];
          displayPreview = first?.qText || first?.question || 'MCQ Content';
        }

        return {
          ...item,
          id: item.id,
          card_id: item.card_id,
          label: item.label,
          type: item.activity_type,
          btnLabel: item.btn_label,
          title: parsedBody?.title || item.label,
          display_question: displayPreview,
          full_details: parsedBody,
          grade: item.grade || 'N/A',
          language: item.language || 'N/A',
          curriculum: item.curriculum || 'N/A',
        };
      });

      setData(processedData);
      setCurrentPage(1);
    } catch (error) {
      console.error('Fetch Error:', error);
      Swal.fire('Error', 'Failed to fetch filtered data', 'error');
    } finally {
      setLoading(false);
    }
  }, [gradeFilter, langFilter, currFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAction = async (rowData, isReadOnly = false) => {
    setLoading(true);
    try {
      const detailResponse = await get(
        `${GET_ACTIVITY_DETAIL_JSON}/${rowData.id}`
      );
      const contentSource = detailResponse || {};
      const matchTextForForm = contentSource.text || '';
      let questionsForForm = [];

      if (rowData.type === 'mcq' && contentSource.questions) {
        questionsForForm = contentSource.questions.map((q) => {
          let rawOptionsArray = Array.isArray(q.options)
            ? q.options
            : typeof q.options === 'string'
            ? q.options.split('\n')
            : [];
          const correctIndex = rawOptionsArray.findIndex((opt) =>
            String(opt).trim().startsWith('*')
          );
          const cleanOptions = rawOptionsArray.map((opt) =>
            String(opt).replace(/\*/g, '').trim()
          );
          while (cleanOptions.length < 4) cleanOptions.push('');
          return {
            question: q.qText || q.question || '',
            answers: cleanOptions.slice(0, 4),
            correct_answer: correctIndex > -1 ? correctIndex.toString() : '0',
          };
        });
      }

      const editDataPayload = {
        ...rowData,
        data_json: detailResponse,
        data: {
          title: contentSource.title || rowData.label || '',
          text: matchTextForForm,
          questions:
            questionsForForm.length > 0
              ? questionsForForm
              : [
                  {
                    question: '',
                    answers: ['', '', '', ''],
                    correct_answer: '0',
                  },
                ],
        },
        readOnly: isReadOnly,
      };

      navigate('/Exercise-detail', { state: { editData: editDataPayload } });
    } catch (error) {
      console.error('Detail Fetch Error:', error);
      Swal.fire('Error', 'Could not load exercise details.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#2e7d45',
      cancelButtonColor: '#aaa',
      confirmButtonText: 'Delete',
    }).then(async (result) => {
      if (result.isConfirmed) {
        await del(`${DELETE_ACTIVITY}/${id}`);
        loadData();
      }
    });
  };

  // Filter + paginate
  const filteredData = data.filter((row) => {
    if (!globalFilter.trim()) return true;
    const q = globalFilter.toLowerCase();
    return (
      (row.label || '').toLowerCase().includes(q) ||
      (row.grade || '').toLowerCase().includes(q) ||
      (row.language || '').toLowerCase().includes(q) ||
      (row.curriculum || '').toLowerCase().includes(q) ||
      (row.type || '').toLowerCase().includes(q) ||
      String(row.id || '').includes(q)
    );
  });

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getCurrClass = (curriculum) => {
    const c = (curriculum || '').toUpperCase().trim();
    if (['MOE', 'IGCSE', 'IB', 'CBSE'].includes(c)) return `curr-${c}`;
    return 'curr-OTHER';
  };

  const getTypeStyle = (type) => {
    const t = (type || '').toLowerCase();
    if (t === 'mcq')
      return { bg: '#dbeafe', color: '#1a5faa', border: '#bfcfe8' };
    if (t === 'match')
      return { bg: '#d0ede9', color: '#1e8a7a', border: '#a8d8d2' };
    if (t === 'sequence')
      return { bg: '#fdecd8', color: '#b45a10', border: '#e8c8a8' };
    if (t === 'completeword')
      return { bg: '#ede9fe', color: '#6b21a8', border: '#c4b5fd' };
    return { bg: '#e2e8de', color: '#4a5e45', border: '#c9d6c4' };
  };

  return (
    <div className="page-content">
      <GlobalLoader loading={loading} />

      <style>{`
        .table-card-body { padding: 0 !important; }

        .filter-bar {
          padding: 18px 26px;
          border-bottom: 1px solid #e2e8de;
          background: #f8faf6;
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: flex-end;
        }
        .filter-bar .filter-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
          flex: 1;
          min-width: 140px;
          max-width: 200px;
        }
        .filter-bar .filter-group label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8fa688;
          font-weight: 600;
          margin: 0;
        }
        .filter-bar .filter-group select {
          padding: 7px 10px;
          border-radius: 8px;
          border: 1px solid #e2e8de;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #1a2518;
          background: #fff;
          outline: none;
          transition: border 0.18s;
          cursor: pointer;
        }
        .filter-bar .filter-group select:focus { border-color: #4aab63; }

        .table-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding: 20px 26px 16px;
          border-bottom: 1px solid #e2e8de;
          flex-wrap: wrap;
          gap: 12px;
        }
        .table-top-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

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
        .td-label { font-weight: 700; color: #1a2518; }
        .td-meta  { font-size: 12px; color: #4a5e45; font-weight: 500; }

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
        .act-btn:hover        { border-color: #4aab63; color: #2e7d45; background: #eaf5ec; }
        .act-btn.danger:hover { border-color: #e57373; color: #c62828; background: #fdecea; }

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

      <Container fluid>
        {/* <Breadcrumbs title="Admin" breadcrumbItem="Activity Dashboard" /> */}

        <Card
          className="border-0 shadow-sm mb-4 overflow-hidden"
          style={{ borderRadius: '14px' }}
        >
          <CardBody className="table-card-body">
            {/* ── Filter Bar ── */}
            <div className="filter-bar">
              <div className="filter-group">
                <label>Grade</label>
                <select
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value)}
                >
                  <option value="All">All Grades</option>
                  {fieldOptions.grades.map((g, i) => (
                    <option key={i} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <label>Language</label>
                <select
                  value={langFilter}
                  onChange={(e) => setLangFilter(e.target.value)}
                >
                  <option value="All">All Languages</option>
                  {fieldOptions.languages.map((l, i) => (
                    <option key={i} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <label>Curriculum</label>
                <select
                  value={currFilter}
                  onChange={(e) => setCurrFilter(e.target.value)}
                >
                  <option value="All">All Curriculums</option>
                  {fieldOptions.curriculums.map((c, i) => (
                    <option key={i} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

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
                  Activity Dashboard
                </h4> */}
                <p
                  className="text-muted mb-0"
                  style={{ fontSize: '11px', color: '#8fa688' }}
                >
                  {filteredData.length} activit
                  {filteredData.length === 1 ? 'y' : 'ies'} found
                </p>
              </div>
              <div className="table-top-right">
                <div className="search-input-wrap">
                  <i className="mdi mdi-magnify" />
                  <input
                    type="text"
                    placeholder="Search activities..."
                    value={globalFilter}
                    onChange={(e) => {
                      setGlobalFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>
                <button
                  className="add-btn"
                  onClick={() => navigate('/Exercise-detail')}
                >
                  <i className="mdi mdi-plus" /> Add Activity
                </button>
              </div>
            </div>

            {/* ── Table ── */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <div className="table-responsive">
                <Table className="custom-lms-table table-borderless mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Grade</th>
                      <th>Language</th>
                      <th>Curriculum</th>
                      <th>Type</th>
                      <th>Label</th>
                      <th className="th-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.length > 0 ? (
                      paginatedData.map((row) => {
                        const typeStyle = getTypeStyle(row.type);
                        return (
                          <tr key={row.id}>
                            <td className="td-id">#{row.id}</td>
                            <td className="td-meta">{row.grade}</td>
                            <td className="td-meta">{row.language}</td>
                            <td>
                              <span
                                className={`curr-badge ${getCurrClass(
                                  row.curriculum
                                )}`}
                              >
                                {(row.curriculum || 'N/A').toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <span
                                className="curr-badge"
                                style={{
                                  background: typeStyle.bg,
                                  color: typeStyle.color,
                                  border: `1px solid ${typeStyle.border}`,
                                }}
                              >
                                {row.type || 'N/A'}
                              </span>
                            </td>
                            <td className="td-label">{row.label}</td>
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
                                  onClick={() => handleAction(row, true)}
                                  title="View"
                                >
                                  <i className="mdi mdi-eye-outline" />
                                </div>
                                <div
                                  className="act-btn"
                                  onClick={() => handleAction(row, false)}
                                  title="Edit"
                                >
                                  <i className="mdi mdi-pencil-outline" />
                                </div>
                                <div
                                  className="act-btn danger"
                                  onClick={() => handleDelete(row.id)}
                                  title="Delete"
                                >
                                  <i className="mdi mdi-trash-can-outline" />
                                </div>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-5 text-muted">
                          <p className="mb-0">No activities found.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            )}

            {/* ── Pagination ── */}
            {filteredData.length > pageSize && (
              <div className="lms-pagination">
                <span>
                  Showing {(currentPage - 1) * pageSize + 1}–
                  {Math.min(currentPage * pageSize, filteredData.length)} of{' '}
                  {filteredData.length}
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
    </div>
  );
};

export default InvoicesList;
