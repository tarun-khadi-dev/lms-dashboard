// // // import React, { useEffect, useRef, useCallback } from 'react';
// // // import { useLocation } from 'react-router-dom';
// // // import PropTypes from 'prop-types';

// // // // //Import Scrollbar
// // // import SimpleBar from 'simplebar-react';

// // // // MetisMenu
// // // //import MetisMenu from "metismenujs";
// // // import withRouter from 'components/Common/withRouter';
// // // import { Link } from 'react-router-dom';

// // // //i18n
// // // import { withTranslation } from 'react-i18next';

// // // const SidebarContent = (props) => {
// // //   const ref = useRef();
// // //   const activateParentDropdown = useCallback((item) => {
// // //     item.classList.add('active');
// // //     const parent = item.parentElement;
// // //     const parent2El = parent.childNodes[1];

// // //     if (parent2El && parent2El.id !== 'side-menu') {
// // //       parent2El.classList.add('mm-show');
// // //     }

// // //     if (parent) {
// // //       parent.classList.add('mm-active');
// // //       const parent2 = parent.parentElement;

// // //       if (parent2) {
// // //         parent2.classList.add('mm-show'); // ul tag

// // //         const parent3 = parent2.parentElement; // li tag

// // //         if (parent3) {
// // //           parent3.classList.add('mm-active'); // li
// // //           parent3.childNodes[0].classList.add('mm-active'); //a
// // //           const parent4 = parent3.parentElement; // ul
// // //           if (parent4) {
// // //             parent4.classList.add('mm-show'); // ul
// // //             const parent5 = parent4.parentElement;
// // //             if (parent5) {
// // //               parent5.classList.add('mm-show'); // li
// // //               parent5.childNodes[0].classList.add('mm-active'); // a tag
// // //             }
// // //           }
// // //         }
// // //       }
// // //       scrollElement(item);
// // //       return false;
// // //     }
// // //     scrollElement(item);
// // //     return false;
// // //   }, []);

// // //   const removeActivation = (items) => {
// // //     for (var i = 0; i < items.length; ++i) {
// // //       var item = items[i];
// // //       const parent = items[i].parentElement;

// // //       if (item && item.classList.contains('active')) {
// // //         item.classList.remove('active');
// // //       }
// // //       if (parent) {
// // //         const parent2El =
// // //           parent.childNodes && parent.childNodes.lenght && parent.childNodes[1]
// // //             ? parent.childNodes[1]
// // //             : null;
// // //         if (parent2El && parent2El.id !== 'side-menu') {
// // //           parent2El.classList.remove('mm-show');
// // //         }

// // //         parent.classList.remove('mm-active');
// // //         const parent2 = parent.parentElement;

// // //         if (parent2) {
// // //           parent2.classList.remove('mm-show');

// // //           const parent3 = parent2.parentElement;
// // //           if (parent3) {
// // //             parent3.classList.remove('mm-active'); // li
// // //             parent3.childNodes[0].classList.remove('mm-active');

// // //             const parent4 = parent3.parentElement; // ul
// // //             if (parent4) {
// // //               parent4.classList.remove('mm-show'); // ul
// // //               const parent5 = parent4.parentElement;
// // //               if (parent5) {
// // //                 parent5.classList.remove('mm-show'); // li
// // //                 parent5.childNodes[0].classList.remove('mm-active'); // a tag
// // //               }
// // //             }
// // //           }
// // //         }
// // //       }
// // //     }
// // //   };

// // //   const path = useLocation();
// // //   const activeMenu = useCallback(() => {
// // //     const pathName = path.pathname;
// // //     let matchingMenuItem = null;
// // //     const ul = document.getElementById('side-menu');
// // //     const items = ul.getElementsByTagName('a');
// // //     removeActivation(items);

// // //     for (let i = 0; i < items.length; ++i) {
// // //       if (pathName === items[i].pathname) {
// // //         matchingMenuItem = items[i];
// // //         break;
// // //       }
// // //     }
// // //     if (matchingMenuItem) {
// // //       activateParentDropdown(matchingMenuItem);
// // //     }
// // //   }, [path.pathname, activateParentDropdown]);

// // //   useEffect(() => {
// // //     ref.current.recalculate();
// // //   }, []);

// // //   // useEffect(() => {
// // //   //   new MetisMenu("#side-menu");
// // //   //   activeMenu();
// // //   // }, []);

// // //   useEffect(() => {
// // //     window.scrollTo({ top: 0, behavior: 'smooth' });
// // //     activeMenu();
// // //   }, [activeMenu]);

// // //   function scrollElement(item) {
// // //     if (item) {
// // //       const currentPosition = item.offsetTop;
// // //       if (currentPosition > window.innerHeight) {
// // //         ref.current.getScrollElement().scrollTop = currentPosition - 300;
// // //       }
// // //     }
// // //   }

// // //   return (
// // //     <React.Fragment>
// // //       <SimpleBar className="h-100" ref={ref}>
// // //         <div id="sidebar-menu">
// // //           <ul className="metismenu list-unstyled" id="side-menu">
// // //             <li className="menu-title">{props.t('Menu')} </li>

// // //             <li>
// // //               <Link to="/dashboard">
// // //                 <i className="bx bx-home-circle"></i>
// // //                 <span>{props.t('Dashboard')}</span>
// // //               </Link>
// // //             </li>
// // //             <li>
// // //               {/* <Link to="/tables-responsive"> */}
// // //               <Link to="/Performance-table">
// // //                 <i className="bx bx-line-chart"></i>
// // //                 <span>{props.t('Performance Tables')}</span>
// // //               </Link>
// // //             </li>
// // //             <li>
// // //               {/* <Link to="/ecommerce-orders"> */}
// // //               <Link to="/staff-list">
// // //                 <i className="bx bx-group"></i>
// // //                 <span>{props.t('Staff')}</span>
// // //               </Link>
// // //             </li>
// // //             <li>
// // //               {/* <Link to="/ecommerce-customers"> */}
// // //               <Link to="/Registration-List">
// // //                 <i className="bx bx-clipboard"></i>
// // //                 <span>{props.t('Registration')}</span>
// // //               </Link>
// // //             </li>

// // //             <li>
// // //               <Link className="has-arrow ">
// // //                 <i className="bx bx-receipt"></i>
// // //                 <span>{props.t('Exercise Management')}</span>
// // //               </Link>
// // //               <ul className="sub-menu">
// // //                 <li>
// // //                   <Link to="/manage-cards">{props.t('Manage Cards')}</Link>
// // //                 </li>

// // //                 <li>
// // //                   {/* <Link to="/invoices-list">{props.t('Exercise type')}</Link> */}
// // //                   <Link to="/Exercise-type">{props.t('Exercise type')}</Link>
// // //                 </li>
// // //               </ul>
// // //             </li>
// // //           </ul>
// // //         </div>
// // //       </SimpleBar>
// // //     </React.Fragment>
// // //   );
// // // };

// // // SidebarContent.propTypes = {
// // //   location: PropTypes.object,
// // //   t: PropTypes.any,
// // // };

// // // export default withRouter(withTranslation()(SidebarContent));

// // import React, { useEffect, useRef, useCallback } from 'react';
// // import { useLocation } from 'react-router-dom';
// // import PropTypes from 'prop-types';

// // // //Import Scrollbar
// // import SimpleBar from 'simplebar-react';

// // import withRouter from 'components/Common/withRouter';
// // import { Link } from 'react-router-dom';

// // //i18n
// // import { withTranslation } from 'react-i18next';

// // const SidebarContent = (props) => {
// //   const ref = useRef();
// //   const path = useLocation();

// //   // Bulletproof React logic to check if a link is active based on the URL
// //   const isLinkActive = (itemPath) => {
// //     if (!path || !path.pathname) return false;
// //     const current = path.pathname.toLowerCase();
// //     const target = itemPath.toLowerCase();
// //     return current === target || current.endsWith(target);
// //   };

// //   const activateParentDropdown = useCallback((item) => {
// //     const parent = item.parentElement;

// //     const parent2El =
// //       parent.childNodes && parent.childNodes.length > 1
// //         ? parent.childNodes[1]
// //         : null;

// //     if (parent2El && parent2El.id !== 'side-menu' && parent2El.classList) {
// //       parent2El.classList.add('mm-show');
// //     }

// //     if (parent) {
// //       parent.classList.add('mm-active');
// //       const parent2 = parent.parentElement;

// //       if (parent2) {
// //         parent2.classList.add('mm-show');

// //         const parent3 = parent2.parentElement;

// //         if (parent3) {
// //           parent3.classList.add('mm-active');
// //           if (parent3.childNodes[0] && parent3.childNodes[0].classList) {
// //             parent3.childNodes[0].classList.add('mm-active');
// //           }

// //           const parent4 = parent3.parentElement;
// //           if (parent4) {
// //             parent4.classList.add('mm-show');
// //             const parent5 = parent4.parentElement;
// //             if (parent5) {
// //               parent5.classList.add('mm-show');
// //               if (parent5.childNodes[0] && parent5.childNodes[0].classList) {
// //                 parent5.childNodes[0].classList.add('mm-active');
// //               }
// //             }
// //           }
// //         }
// //       }
// //       scrollElement(item);
// //       return false;
// //     }
// //     scrollElement(item);
// //     return false;
// //   }, []);

// //   const removeActivation = (items) => {
// //     for (var i = 0; i < items.length; ++i) {
// //       const parent = items[i].parentElement;

// //       if (parent) {
// //         const parent2El =
// //           parent.childNodes && parent.childNodes.length && parent.childNodes[1]
// //             ? parent.childNodes[1]
// //             : null;
// //         if (parent2El && parent2El.id !== 'side-menu' && parent2El.classList) {
// //           parent2El.classList.remove('mm-show');
// //         }

// //         parent.classList.remove('mm-active');
// //         const parent2 = parent.parentElement;

// //         if (parent2) {
// //           parent2.classList.remove('mm-show');

// //           const parent3 = parent2.parentElement;
// //           if (parent3) {
// //             parent3.classList.remove('mm-active');
// //             if (parent3.childNodes[0] && parent3.childNodes[0].classList) {
// //               parent3.childNodes[0].classList.remove('mm-active');
// //             }

// //             const parent4 = parent3.parentElement;
// //             if (parent4) {
// //               parent4.classList.remove('mm-show');
// //               const parent5 = parent4.parentElement;
// //               if (parent5) {
// //                 parent5.classList.remove('mm-show');
// //                 if (parent5.childNodes[0] && parent5.childNodes[0].classList) {
// //                   parent5.childNodes[0].classList.remove('mm-active');
// //                 }
// //               }
// //             }
// //           }
// //         }
// //       }
// //     }
// //   };

// //   const activeMenu = useCallback(() => {
// //     const pathName = path.pathname.toLowerCase();
// //     let matchingMenuItem = null;
// //     const ul = document.getElementById('side-menu');
// //     if (!ul) return;

// //     const items = ul.getElementsByTagName('a');
// //     removeActivation(items);

// //     for (let i = 0; i < items.length; ++i) {
// //       let itemHref = items[i].getAttribute('href');
// //       if (itemHref && itemHref !== '#') {
// //         itemHref = itemHref.toLowerCase();
// //         if (pathName === itemHref || pathName.endsWith(itemHref)) {
// //           matchingMenuItem = items[i];
// //           break;
// //         }
// //       }
// //     }

// //     if (matchingMenuItem) {
// //       activateParentDropdown(matchingMenuItem);
// //     }
// //   }, [path.pathname, activateParentDropdown]);

// //   useEffect(() => {
// //     if (ref.current) {
// //       ref.current.recalculate();
// //     }
// //   }, []);

// //   useEffect(() => {
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //     activeMenu();
// //   }, [activeMenu]);

// //   function scrollElement(item) {
// //     if (item && ref.current) {
// //       const currentPosition = item.offsetTop;
// //       if (currentPosition > window.innerHeight) {
// //         ref.current.getScrollElement().scrollTop = currentPosition - 300;
// //       }
// //     }
// //   }

// //   const isExerciseMenuActive =
// //     isLinkActive('/manage-cards') || isLinkActive('/Exercise-type');

// //   return (
// //     <React.Fragment>
// //       <style>
// //         {`
// //           /* Base Link Style */
// //           #sidebar-menu ul li a {
// //             color: rgba(255, 255, 255, 0.7) !important;
// //             border-radius: 8px;
// //             margin: 2px 12px;  /* Decreased top/bottom margin for tighter fit */
// //             padding: 8px 12px; /* Decreased padding to reduce height */
// //             display: flex;
// //             align-items: center;
// //             transition: all 0.3s ease;
// //             position: relative;
// //             font-weight: 500;
// //             font-size: 14px; /* Slightly smaller to fit long words */
// //             white-space: nowrap; /* Forces text to stay on one line */
// //             text-decoration: none;
// //             background-color: transparent;
// //           }

// //           #sidebar-menu ul li a i {
// //             margin-right: 10px; /* Reduced spacing between icon and text */
// //             font-size: 18px;
// //             min-width: 20px;
// //             text-align: center;
// //           }

// //           /* Exact Hover and Active State (Semi-transparent pill) */
// //           #sidebar-menu ul li a:hover,
// //           #sidebar-menu ul li.mm-active > a,
// //           #sidebar-menu ul li a.active {
// //             background-color: rgba(255, 255, 255, 0.15) !important;
// //             color: #ffffff !important;
// //           }

// //           /* Active Dot Indicator - Only on the exact active link */
// //           #sidebar-menu ul li a.active:not(.has-arrow)::after {
// //             content: '';
// //             position: absolute;
// //             right: 12px;
// //             top: 50%;
// //             transform: translateY(-50%);
// //             width: 6px;
// //             height: 6px;
// //             background-color: #a9dfa9;
// //             border-radius: 50%;
// //             box-shadow: 0 0 5px rgba(169, 223, 169, 0.5);
// //           }

// //           /* Sub-menu styling adjustments */
// //           #sidebar-menu ul.sub-menu {
// //             padding-left: 0;
// //             margin-top: 2px;
// //           }
// //           #sidebar-menu ul.sub-menu li a {
// //             padding: 8px 15px 8px 42px; /* Indent sub items */
// //             margin: 2px 12px;
// //             font-size: 13.5px;
// //             background-color: transparent !important;
// //           }

// //           /* Sub-menu specific hover/active */
// //           #sidebar-menu ul.sub-menu li a:hover,
// //           #sidebar-menu ul.sub-menu li a.active {
// //             background-color: rgba(255, 255, 255, 0.1) !important;
// //             color: #ffffff !important;
// //           }
// //         `}
// //       </style>

// //       <SimpleBar className="h-100" ref={ref}>
// //         <div id="sidebar-menu" className="mt-3">
// //           <ul className="metismenu list-unstyled" id="side-menu">
// //             <li>
// //               <Link
// //                 to="/dashboard"
// //                 className={isLinkActive('/dashboard') ? 'active' : ''}
// //               >
// //                 <i className="bx bx-grid-alt"></i> {/* Updated icon */}
// //                 <span>{props.t('Dashboard')}</span>
// //               </Link>
// //             </li>
// //             <li>
// //               <Link
// //                 to="/Performance-table"
// //                 className={isLinkActive('/Performance-table') ? 'active' : ''}
// //               >
// //                 <i className="bx bx-stats"></i> {/* Updated icon */}
// //                 <span>{props.t('Performance Tables')}</span>
// //               </Link>
// //             </li>
// //             <li>
// //               <Link
// //                 to="/staff-list"
// //                 className={isLinkActive('/staff-list') ? 'active' : ''}
// //               >
// //                 <i className="bx bx-user-pin"></i> {/* Updated icon */}
// //                 <span>{props.t('Staff')}</span>
// //               </Link>
// //             </li>
// //             <li>
// //               <Link
// //                 to="/Registration-List"
// //                 className={isLinkActive('/Registration-List') ? 'active' : ''}
// //               >
// //                 <i className="bx bx-list-check"></i> {/* Updated icon */}
// //                 <span>{props.t('Registration')}</span>
// //               </Link>
// //             </li>

// //             <li>
// //               <Link
// //                 className={`has-arrow ${isExerciseMenuActive ? 'active' : ''}`}
// //                 to="#"
// //               >
// //                 <i className="bx bx-task"></i> {/* Updated icon */}
// //                 <span>{props.t('Exercise Management')}</span>
// //               </Link>
// //               <ul className="sub-menu">
// //                 <li>
// //                   <Link
// //                     to="/manage-cards"
// //                     className={isLinkActive('/manage-cards') ? 'active' : ''}
// //                   >
// //                     {props.t('Manage Cards')}
// //                   </Link>
// //                 </li>
// //                 <li>
// //                   <Link
// //                     to="/Exercise-type"
// //                     className={isLinkActive('/Exercise-type') ? 'active' : ''}
// //                   >
// //                     {props.t('Exercise type')}
// //                   </Link>
// //                 </li>
// //               </ul>
// //             </li>
// //           </ul>
// //         </div>
// //       </SimpleBar>
// //     </React.Fragment>
// //   );
// // };

// // SidebarContent.propTypes = {
// //   location: PropTypes.object,
// //   t: PropTypes.any,
// // };

// // export default withRouter(withTranslation()(SidebarContent));

// import React, { useEffect, useRef, useCallback } from 'react';
// import { useLocation } from 'react-router-dom';
// import PropTypes from 'prop-types';

// // //Import Scrollbar
// import SimpleBar from 'simplebar-react';

// import withRouter from 'components/Common/withRouter';
// import { Link } from 'react-router-dom';

// //i18n
// import { withTranslation } from 'react-i18next';

// const SidebarContent = (props) => {
//   const ref = useRef();
//   const path = useLocation();

//   const isLinkActive = (itemPath) => {
//     if (!path || !path.pathname) return false;
//     const current = path.pathname.toLowerCase();
//     const target = itemPath.toLowerCase();
//     return current === target || current.endsWith(target);
//   };

//   const activateParentDropdown = useCallback((item) => {
//     const parent = item.parentElement;

//     const parent2El =
//       parent.childNodes && parent.childNodes.length > 1
//         ? parent.childNodes[1]
//         : null;

//     if (parent2El && parent2El.id !== 'side-menu' && parent2El.classList) {
//       parent2El.classList.add('mm-show');
//     }

//     if (parent) {
//       parent.classList.add('mm-active');
//       const parent2 = parent.parentElement;

//       if (parent2) {
//         parent2.classList.add('mm-show');

//         const parent3 = parent2.parentElement;

//         if (parent3) {
//           parent3.classList.add('mm-active');
//           if (parent3.childNodes[0] && parent3.childNodes[0].classList) {
//             parent3.childNodes[0].classList.add('mm-active');
//           }

//           const parent4 = parent3.parentElement;
//           if (parent4) {
//             parent4.classList.add('mm-show');
//             const parent5 = parent4.parentElement;
//             if (parent5) {
//               parent5.classList.add('mm-show');
//               if (parent5.childNodes[0] && parent5.childNodes[0].classList) {
//                 parent5.childNodes[0].classList.add('mm-active');
//               }
//             }
//           }
//         }
//       }
//       scrollElement(item);
//       return false;
//     }
//     scrollElement(item);
//     return false;
//   }, []);

//   const removeActivation = (items) => {
//     for (var i = 0; i < items.length; ++i) {
//       const parent = items[i].parentElement;

//       if (parent) {
//         const parent2El =
//           parent.childNodes && parent.childNodes.length && parent.childNodes[1]
//             ? parent.childNodes[1]
//             : null;
//         if (parent2El && parent2El.id !== 'side-menu' && parent2El.classList) {
//           parent2El.classList.remove('mm-show');
//         }

//         parent.classList.remove('mm-active');
//         const parent2 = parent.parentElement;

//         if (parent2) {
//           parent2.classList.remove('mm-show');

//           const parent3 = parent2.parentElement;
//           if (parent3) {
//             parent3.classList.remove('mm-active');
//             if (parent3.childNodes[0] && parent3.childNodes[0].classList) {
//               parent3.childNodes[0].classList.remove('mm-active');
//             }

//             const parent4 = parent3.parentElement;
//             if (parent4) {
//               parent4.classList.remove('mm-show');
//               const parent5 = parent4.parentElement;
//               if (parent5) {
//                 parent5.classList.remove('mm-show');
//                 if (parent5.childNodes[0] && parent5.childNodes[0].classList) {
//                   parent5.childNodes[0].classList.remove('mm-active');
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   };

//   const activeMenu = useCallback(() => {
//     const pathName = path.pathname.toLowerCase();
//     let matchingMenuItem = null;
//     const ul = document.getElementById('side-menu');
//     if (!ul) return;

//     const items = ul.getElementsByTagName('a');
//     removeActivation(items);

//     for (let i = 0; i < items.length; ++i) {
//       let itemHref = items[i].getAttribute('href');
//       if (itemHref && itemHref !== '#') {
//         itemHref = itemHref.toLowerCase();
//         if (pathName === itemHref || pathName.endsWith(itemHref)) {
//           matchingMenuItem = items[i];
//           break;
//         }
//       }
//     }

//     if (matchingMenuItem) {
//       activateParentDropdown(matchingMenuItem);
//     }
//   }, [path.pathname, activateParentDropdown]);

//   useEffect(() => {
//     if (ref.current) {
//       ref.current.recalculate();
//     }
//   }, []);

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//     activeMenu();
//   }, [activeMenu]);

//   function scrollElement(item) {
//     if (item && ref.current) {
//       const currentPosition = item.offsetTop;
//       if (currentPosition > window.innerHeight) {
//         ref.current.getScrollElement().scrollTop = currentPosition - 300;
//       }
//     }
//   }

//   const isExerciseMenuActive =
//     isLinkActive('/manage-cards') || isLinkActive('/Exercise-type');

//   return (
//     <React.Fragment>
//       <style>
//         {`
//           /* Base Link Style */
//           #sidebar-menu ul li a {
//             color: rgba(255, 255, 255, 0.7) !important;
//             border-radius: 8px;
//             margin: 2px 12px;
//             padding: 8px 12px;
//             display: flex;
//             align-items: center;
//             transition: all 0.3s ease;
//             position: relative;
//             font-weight: 500;
//             font-size: 14px;
//             white-space: nowrap;
//             text-decoration: none;
//             background-color: transparent;
//           }

//           #sidebar-menu ul li a i {
//             margin-right: 10px;
//             font-size: 18px;
//             min-width: 20px;
//             text-align: center;
//           }

//           /* Exact Hover and Active State */
//           #sidebar-menu ul li a:hover,
//           #sidebar-menu ul li.mm-active > a,
//           #sidebar-menu ul li a.active {
//             background-color: rgba(255, 255, 255, 0.15) !important;
//             color: #ffffff !important;
//           }

//           /* Active Dot Indicator */
//           #sidebar-menu ul li a.active:not(.has-arrow)::after {
//             content: '';
//             position: absolute;
//             right: 12px;
//             top: 50%;
//             transform: translateY(-50%);
//             width: 6px;
//             height: 6px;
//             background-color: #a9dfa9;
//             border-radius: 50%;
//             box-shadow: 0 0 5px rgba(169, 223, 169, 0.5);
//           }

//           /* Sub-menu styling */
//           #sidebar-menu ul.sub-menu {
//             padding-left: 0;
//             margin-top: 2px;
//           }
//           #sidebar-menu ul.sub-menu li a {
//             padding: 8px 15px 8px 42px;
//             margin: 2px 12px;
//             font-size: 13.5px;
//             background-color: transparent !important;
//           }

//           #sidebar-menu ul.sub-menu li a:hover,
//           #sidebar-menu ul.sub-menu li a.active {
//             background-color: rgba(255, 255, 255, 0.1) !important;
//             color: #ffffff !important;
//           }

//           .sidebar-profile-wrapper {
//             padding: 0 15px;
//           }

//           /* =========================================
//              CONDENSED MODE FIXES (COLLAPSED SIDEBAR)
//              ========================================= */
//           body.vertical-collpsed #sidebar-menu ul li a {
//             margin: 4px 12px !important;
//             padding: 10px !important;
//             justify-content: center !important;
//           }
//           body.vertical-collpsed #sidebar-menu ul li a i {
//             margin-right: 0 !important; /* Center the icon */
//             font-size: 20px !important;
//           }
//           body.vertical-collpsed #sidebar-menu ul li a.active::after {
//             display: none !important; /* Hide dot so it doesn't overlap icon */
//           }
//           body.vertical-collpsed .sidebar-profile-wrapper {
//             padding: 0 10px !important; /* Squeeze wrapper slightly */
//           }
//           body.vertical-collpsed .profile-user-info {
//             display: none !important; /* Hide text and dots */
//           }
//           body.vertical-collpsed .profile-inner-card {
//             padding: 8px !important;
//             justify-content: center !important;
//             background: transparent !important;
//             border: none !important;
//           }
//         `}
//       </style>

//       <SimpleBar className="h-100" ref={ref}>
//         <div id="sidebar-menu" className="mt-3">
//           <ul className="metismenu list-unstyled" id="side-menu">
//             <li>
//               <Link
//                 to="/dashboard"
//                 className={isLinkActive('/dashboard') ? 'active' : ''}
//               >
//                 <i className="bx bx-grid-alt"></i>
//                 <span>{props.t('Dashboard')}</span>
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/Performance-table"
//                 className={isLinkActive('/Performance-table') ? 'active' : ''}
//               >
//                 <i className="bx bx-stats"></i>
//                 <span>{props.t('Performance Tables')}</span>
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/staff-list"
//                 className={isLinkActive('/staff-list') ? 'active' : ''}
//               >
//                 <i className="bx bx-user-pin"></i>
//                 <span>{props.t('Staff')}</span>
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/Registration-List"
//                 className={isLinkActive('/Registration-List') ? 'active' : ''}
//               >
//                 <i className="bx bx-list-check"></i>
//                 <span>{props.t('Registration')}</span>
//               </Link>
//             </li>

//             <li>
//               <Link
//                 className={`has-arrow ${isExerciseMenuActive ? 'active' : ''}`}
//                 to="#"
//               >
//                 <i className="bx bx-task"></i>
//                 <span>{props.t('Exercise Management')}</span>
//               </Link>
//               <ul className="sub-menu">
//                 <li>
//                   <Link
//                     to="/manage-cards"
//                     className={isLinkActive('/manage-cards') ? 'active' : ''}
//                   >
//                     {props.t('Manage Cards')}
//                   </Link>
//                 </li>
//                 <li>
//                   <Link
//                     to="/Exercise-type"
//                     className={isLinkActive('/Exercise-type') ? 'active' : ''}
//                   >
//                     {props.t('Exercise type')}
//                   </Link>
//                 </li>
//                 <li>
//                   {/* <Link to="/invoices-list">{props.t('Exercise type')}</Link> */}
//                   <Link to="/Field-list">{props.t('Field List')}</Link>
//                 </li>
//               </ul>
//             </li>
//           </ul>
//         </div>
//       </SimpleBar>
//     </React.Fragment>
//   );
// };

// SidebarContent.propTypes = {
//   location: PropTypes.object,
//   t: PropTypes.any,
// };

// export default withRouter(withTranslation()(SidebarContent));

import React, { useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

// Import Scrollbar
import SimpleBar from 'simplebar-react';

import withRouter from 'components/Common/withRouter';
import { Link } from 'react-router-dom';

//i18n
import { withTranslation } from 'react-i18next';

const SidebarContent = (props) => {
  const ref = useRef();
  const path = useLocation();

  const isLinkActive = (itemPath) => {
    if (!path || !path.pathname) return false;
    const current = path.pathname.toLowerCase();
    const target = itemPath.toLowerCase();
    return current === target || current.endsWith(target);
  };

  const activateParentDropdown = useCallback((item) => {
    const parent = item.parentElement;

    const parent2El =
      parent.childNodes && parent.childNodes.length > 1
        ? parent.childNodes[1]
        : null;

    if (parent2El && parent2El.id !== 'side-menu' && parent2El.classList) {
      parent2El.classList.add('mm-show');
    }

    if (parent) {
      parent.classList.add('mm-active');
      const parent2 = parent.parentElement;

      if (parent2) {
        parent2.classList.add('mm-show');

        const parent3 = parent2.parentElement;

        if (parent3) {
          parent3.classList.add('mm-active');
          if (parent3.childNodes[0] && parent3.childNodes[0].classList) {
            parent3.childNodes[0].classList.add('mm-active');
          }

          const parent4 = parent3.parentElement;
          if (parent4) {
            parent4.classList.add('mm-show');
            const parent5 = parent4.parentElement;
            if (parent5) {
              parent5.classList.add('mm-show');
              if (parent5.childNodes[0] && parent5.childNodes[0].classList) {
                parent5.childNodes[0].classList.add('mm-active');
              }
            }
          }
        }
      }
      scrollElement(item);
      return false;
    }
    scrollElement(item);
    return false;
  }, []);

  const removeActivation = (items) => {
    for (var i = 0; i < items.length; ++i) {
      const parent = items[i].parentElement;

      if (parent) {
        const parent2El =
          parent.childNodes && parent.childNodes.length && parent.childNodes[1]
            ? parent.childNodes[1]
            : null;
        if (parent2El && parent2El.id !== 'side-menu' && parent2El.classList) {
          parent2El.classList.remove('mm-show');
        }

        parent.classList.remove('mm-active');
        const parent2 = parent.parentElement;

        if (parent2) {
          parent2.classList.remove('mm-show');

          const parent3 = parent2.parentElement;
          if (parent3) {
            parent3.classList.remove('mm-active');
            if (parent3.childNodes[0] && parent3.childNodes[0].classList) {
              parent3.childNodes[0].classList.remove('mm-active');
            }

            const parent4 = parent3.parentElement;
            if (parent4) {
              parent4.classList.remove('mm-show');
              const parent5 = parent4.parentElement;
              if (parent5) {
                parent5.classList.remove('mm-show');
                if (parent5.childNodes[0] && parent5.childNodes[0].classList) {
                  parent5.childNodes[0].classList.remove('mm-active');
                }
              }
            }
          }
        }
      }
    }
  };

  const activeMenu = useCallback(() => {
    const pathName = path.pathname.toLowerCase();
    let matchingMenuItem = null;
    const ul = document.getElementById('side-menu');
    if (!ul) return;

    const items = ul.getElementsByTagName('a');
    removeActivation(items);

    for (let i = 0; i < items.length; ++i) {
      let itemHref = items[i].getAttribute('href');
      if (itemHref && itemHref !== '#') {
        itemHref = itemHref.toLowerCase();
        if (pathName === itemHref || pathName.endsWith(itemHref)) {
          matchingMenuItem = items[i];
          break;
        }
      }
    }

    if (matchingMenuItem) {
      activateParentDropdown(matchingMenuItem);
    }
  }, [path.pathname, activateParentDropdown]);

  useEffect(() => {
    if (ref.current) {
      ref.current.recalculate();
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    activeMenu();
  }, [activeMenu]);

  function scrollElement(item) {
    if (item && ref.current) {
      const currentPosition = item.offsetTop;
      if (currentPosition > window.innerHeight) {
        ref.current.getScrollElement().scrollTop = currentPosition - 300;
      }
    }
  }

  // Include the new Field-list path so the parent menu stays open!
  const isExerciseMenuActive =
    isLinkActive('/manage-cards') ||
    isLinkActive('/Exercise-type') ||
    isLinkActive('/Field-list');

  return (
    <React.Fragment>
      <style>
        {`
          /* Base Link Style */
          #sidebar-menu ul li a {
            color: rgba(255, 255, 255, 0.7) !important;
            border-radius: 8px;
            margin: 2px 12px;
            padding: 8px 12px;
            display: flex;
            align-items: center;
            transition: all 0.3s ease;
            position: relative;
            font-weight: 500;
            font-size: 14px;
            white-space: nowrap;
            text-decoration: none;
            background-color: transparent;
          }

          #sidebar-menu ul li a i {
            margin-right: 10px;
            font-size: 18px;
            min-width: 20px;
            text-align: center;
          }

          /* Exact Hover and Active State */
          #sidebar-menu ul li a:hover,
          #sidebar-menu ul li.mm-active > a,
          #sidebar-menu ul li a.active {
            background-color: rgba(255, 255, 255, 0.15) !important;
            color: #ffffff !important;
          }

          /* Active Dot Indicator */
          #sidebar-menu ul li a.active:not(.has-arrow)::after {
            content: '';
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            width: 6px;
            height: 6px;
            background-color: #a9dfa9;
            border-radius: 50%;
            box-shadow: 0 0 5px rgba(169, 223, 169, 0.5);
          }

          /* Sub-menu styling */
          #sidebar-menu ul.sub-menu {
            padding-left: 0;
            margin-top: 2px;
          }
          #sidebar-menu ul.sub-menu li a {
            padding: 8px 15px 8px 42px;
            margin: 2px 12px;
            font-size: 13.5px;
            background-color: transparent !important;
          }

          #sidebar-menu ul.sub-menu li a:hover,
          #sidebar-menu ul.sub-menu li a.active {
            background-color: rgba(255, 255, 255, 0.1) !important;
            color: #ffffff !important;
          }

          .sidebar-profile-wrapper {
            padding: 0 15px;
          }

          /* CONDENSED MODE FIXES (COLLAPSED SIDEBAR) */
          body.vertical-collpsed #sidebar-menu ul li a {
            margin: 4px 12px !important;
            padding: 10px !important;
            justify-content: center !important;
          }
          body.vertical-collpsed #sidebar-menu ul li a i {
            margin-right: 0 !important;
            font-size: 20px !important;
          }
          body.vertical-collpsed #sidebar-menu ul li a.active::after {
            display: none !important;
          }
          body.vertical-collpsed .sidebar-profile-wrapper {
            padding: 0 10px !important;
          }
          body.vertical-collpsed .profile-user-info {
            display: none !important;
          }
          body.vertical-collpsed .profile-inner-card {
            padding: 8px !important;
            justify-content: center !important;
            background: transparent !important;
            border: none !important;
          }
        `}
      </style>

      <SimpleBar className="h-100" ref={ref}>
        <div id="sidebar-menu" className="mt-3">
          <ul className="metismenu list-unstyled" id="side-menu">
            <li>
              <Link
                to="/dashboard"
                className={isLinkActive('/dashboard') ? 'active' : ''}
              >
                <i className="bx bx-grid-alt"></i>
                <span>{props.t('Dashboard')}</span>
              </Link>
            </li>
            <li>
              <Link
                to="/Performance-table"
                className={isLinkActive('/Performance-table') ? 'active' : ''}
              >
                <i className="bx bx-stats"></i>
                <span>{props.t('Performance Tables')}</span>
              </Link>
            </li>
            <li>
              <Link
                to="/staff-list"
                className={isLinkActive('/staff-list') ? 'active' : ''}
              >
                <i className="bx bx-user-pin"></i>
                <span>{props.t('Staff')}</span>
              </Link>
            </li>
            <li>
              <Link
                to="/Registration-List"
                className={isLinkActive('/Registration-List') ? 'active' : ''}
              >
                <i className="bx bx-list-check"></i>
                <span>{props.t('Registration')}</span>
              </Link>
            </li>

            <li>
              <Link
                className={`has-arrow ${isExerciseMenuActive ? 'active' : ''}`}
                to="#"
              >
                <i className="bx bx-task"></i>
                <span>{props.t('Exercise Management')}</span>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link
                    to="/manage-cards"
                    className={isLinkActive('/manage-cards') ? 'active' : ''}
                  >
                    {props.t('Manage Cards')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Exercise-type"
                    className={isLinkActive('/Exercise-type') ? 'active' : ''}
                  >
                    {props.t('Exercise type')}
                  </Link>
                </li>
                {/* NEW FIELD LIST ADDED HERE */}
                <li>
                  <Link
                    to="/Field-list"
                    className={isLinkActive('/Field-list') ? 'active' : ''}
                  >
                    {props.t('Field List')}
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </SimpleBar>
    </React.Fragment>
  );
};

SidebarContent.propTypes = {
  location: PropTypes.object,
  t: PropTypes.any,
};

export default withRouter(withTranslation()(SidebarContent));
