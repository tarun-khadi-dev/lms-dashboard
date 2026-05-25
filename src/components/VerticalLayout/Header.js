// import PropTypes from 'prop-types';
// import React, { useState } from 'react';

// import { connect } from 'react-redux';
// import { Link, useLocation } from 'react-router-dom';

// import logo from '../../assets/images/logo.svg';
// import logoLightSvg from '../../assets/images/logo-light.svg';

// // Import Notifications
// import NotificationDropdown from '../CommonForBoth/TopbarDropdown/NotificationDropdown';

// //i18n
// import { withTranslation } from 'react-i18next';

// // Redux Store
// import {
//   showRightSidebarAction,
//   toggleLeftmenu,
//   changeSidebarType,
// } from '../../store/actions';

// const Header = (props) => {
//   const [search, setsearch] = useState(false);
//   const location = useLocation();

//   // Dynamic Title Logic based on the current URL
//   const getPageTitle = () => {
//     const path = location.pathname.toLowerCase();

//     let title = props.t('Dashboard');
//     let breadcrumb = props.t('LMS Analytics');

//     if (path.includes('/dashboard')) {
//       title = props.t('LMS Analytics');
//       breadcrumb = props.t('LMS Analytics');
//     } else if (path.includes('/performance-table')) {
//       title = props.t('Performance Tables');
//       breadcrumb = props.t('Performance Tables');
//     } else if (path.includes('/staff-list')) {
//       title = props.t('Staff Management');
//       breadcrumb = props.t('Staff');
//     } else if (path.includes('/registration-list')) {
//       title = props.t('Registration Overview');
//       breadcrumb = props.t('Registration');
//     } else if (path.includes('/manage-cards')) {
//       title = props.t('Manage Cards');
//       breadcrumb = `${props.t('Exercise Management')} › ${props.t(
//         'Manage Cards'
//       )}`;
//     } else if (path.includes('/exercise-type')) {
//       title = props.t('Exercise Type');
//       breadcrumb = `${props.t('Exercise Management')} › ${props.t(
//         'Exercise Type'
//       )}`;
//     } else if (path.includes('/profile')) {
//       title = props.t('User Profile');
//       breadcrumb = props.t('Profile');
//     }

//     return { title, breadcrumb };
//   };

//   const { title, breadcrumb } = getPageTitle();

//   return (
//     <React.Fragment>
//       <header id="page-topbar">
//         <div className="navbar-header">
//           <div className="d-flex align-items-center">
//             <div className="navbar-brand-box d-lg-none d-md-block">
//               <Link to="/" className="logo logo-dark">
//                 <span className="logo-sm">
//                   <img src={logo} alt="" height="22" />
//                 </span>
//               </Link>

//               <Link to="/" className="logo logo-light">
//                 <span className="logo-sm">
//                   <img src={logoLightSvg} alt="" height="22" />
//                 </span>
//               </Link>
//             </div>

//             {/* Breadcrumbs and Title UI - INCREASED LEFT MARGIN HERE (ms-4) */}
//             <div className="ms-4 ps-2 d-none d-md-flex flex-column justify-content-center pt-1">
//               <div
//                 style={{
//                   color: '#878a99',
//                   fontSize: '12px',
//                   fontWeight: 500,
//                   marginBottom: '3px',
//                 }}
//               >
//                 Konzeptes{' '}
//                 <span className="mx-1" style={{ fontSize: '11px' }}>
//                   ›
//                 </span>{' '}
//                 <span style={{ color: '#2e7d45' }}>{breadcrumb}</span>
//               </div>
//               <h4
//                 className="mb-0"
//                 style={{ fontWeight: 700, fontSize: '18px', color: '#495057' }}
//               >
//                 {title}
//               </h4>
//             </div>
//           </div>
//           <div className="d-flex">
//             <div className="dropdown d-inline-block d-lg-none ms-2">
//               <button
//                 onClick={() => {
//                   setsearch(!search);
//                 }}
//                 type="button"
//                 className="btn header-item noti-icon "
//                 id="page-header-search-dropdown"
//               >
//                 <i className="mdi mdi-magnify" />
//               </button>
//               <div
//                 className={
//                   search
//                     ? 'dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 show'
//                     : 'dropdown-menu dropdown-menu-lg dropdown-menu-end p-0'
//                 }
//                 aria-labelledby="page-header-search-dropdown"
//               >
//                 <form className="p-3">
//                   <div className="form-group m-0">
//                     <div className="input-group">
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Search ..."
//                         aria-label="Recipient's username"
//                       />
//                       <div className="input-group-append">
//                         <button className="btn btn-primary" type="submit">
//                           <i className="mdi mdi-magnify" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </form>
//               </div>
//             </div>

//             <NotificationDropdown />

//             <div
//               onClick={() => {
//                 props.showRightSidebarAction(!props.showRightSidebar);
//               }}
//               className="dropdown d-inline-block"
//             ></div>
//           </div>
//         </div>
//       </header>
//     </React.Fragment>
//   );
// };

// Header.propTypes = {
//   changeSidebarType: PropTypes.func,
//   leftMenu: PropTypes.any,
//   leftSideBarType: PropTypes.any,
//   showRightSidebar: PropTypes.any,
//   showRightSidebarAction: PropTypes.func,
//   t: PropTypes.any,
//   toggleLeftmenu: PropTypes.func,
// };

// const mapStatetoProps = (state) => {
//   const { layoutType, showRightSidebar, leftMenu, leftSideBarType } =
//     state.Layout;
//   return { layoutType, showRightSidebar, leftMenu, leftSideBarType };
// };

// export default connect(mapStatetoProps, {
//   showRightSidebarAction,
//   toggleLeftmenu,
//   changeSidebarType,
// })(withTranslation()(Header));

import PropTypes from 'prop-types';
import React, { useState } from 'react';

import { connect } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import logo from '../../assets/images/logo.svg';
import logoLightSvg from '../../assets/images/logo-light.svg';

// Import Notifications
import NotificationDropdown from '../CommonForBoth/TopbarDropdown/NotificationDropdown';

//i18n
import { withTranslation } from 'react-i18next';

// Redux Store
import {
  showRightSidebarAction,
  toggleLeftmenu,
  changeSidebarType,
} from '../../store/actions';

const Header = (props) => {
  const [search, setsearch] = useState(false);
  const location = useLocation();

  // Dynamic Title Logic based on the current URL
  const getPageTitle = () => {
    const path = location.pathname.toLowerCase();

    let title = props.t('Dashboard');
    let breadcrumb = props.t('LMS Analytics');

    if (path.includes('/dashboard')) {
      title = props.t('LMS Analytics');
      breadcrumb = props.t('LMS Analytics');
    } else if (path.includes('/performance-table')) {
      title = props.t('Performance Tables');
      breadcrumb = props.t('Performance Tables');
    } else if (path.includes('/staff-list')) {
      title = props.t('Staff Management');
      breadcrumb = props.t('Staff');
    } else if (path.includes('/registration-list')) {
      title = props.t('Registration Overview');
      breadcrumb = props.t('Registration');
    } else if (path.includes('/manage-cards')) {
      title = props.t('Manage Cards');
      breadcrumb = `${props.t('Exercise Management')} › ${props.t(
        'Manage Cards'
      )}`;
    } else if (path.includes('/exercise-type')) {
      title = props.t('Exercise Type');
      breadcrumb = `${props.t('Exercise Management')} › ${props.t(
        'Exercise Type'
      )}`;
    } else if (path.includes('/field-list')) {
      // <--- ADDED THIS CONDITION
      title = props.t('Field Management');
      breadcrumb = `${props.t('Exercise Management')} › ${props.t(
        'Field List'
      )}`;
    } else if (path.includes('/profile')) {
      title = props.t('User Profile');
      breadcrumb = props.t('Profile');
    }

    return { title, breadcrumb };
  };

  const { title, breadcrumb } = getPageTitle();

  return (
    <React.Fragment>
      <header id="page-topbar">
        <div className="navbar-header">
          <div className="d-flex align-items-center">
            <div className="navbar-brand-box d-lg-none d-md-block">
              <Link to="/" className="logo logo-dark">
                <span className="logo-sm">
                  <img src={logo} alt="" height="22" />
                </span>
              </Link>

              <Link to="/" className="logo logo-light">
                <span className="logo-sm">
                  <img src={logoLightSvg} alt="" height="22" />
                </span>
              </Link>
            </div>

            {/* Breadcrumbs and Title UI */}
            <div className="ms-4 ps-2 d-none d-md-flex flex-column justify-content-center pt-1">
              <div
                style={{
                  color: '#878a99',
                  fontSize: '12px',
                  fontWeight: 500,
                  marginBottom: '3px',
                }}
              >
                Konzeptes{' '}
                <span className="mx-1" style={{ fontSize: '11px' }}>
                  ›
                </span>{' '}
                <span style={{ color: '#2e7d45' }}>{breadcrumb}</span>
              </div>
              <h4
                className="mb-0"
                style={{ fontWeight: 700, fontSize: '18px', color: '#495057' }}
              >
                {title}
              </h4>
            </div>
          </div>

          <div className="d-flex">
            <div className="dropdown d-inline-block d-lg-none ms-2">
              <button
                onClick={() => {
                  setsearch(!search);
                }}
                type="button"
                className="btn header-item noti-icon "
                id="page-header-search-dropdown"
              >
                <i className="mdi mdi-magnify" />
              </button>
              <div
                className={
                  search
                    ? 'dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 show'
                    : 'dropdown-menu dropdown-menu-lg dropdown-menu-end p-0'
                }
                aria-labelledby="page-header-search-dropdown"
              >
                <form className="p-3">
                  <div className="form-group m-0">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search ..."
                        aria-label="Recipient's username"
                      />
                      <div className="input-group-append">
                        <button className="btn btn-primary" type="submit">
                          <i className="mdi mdi-magnify" />
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <NotificationDropdown />

            <div
              onClick={() => {
                props.showRightSidebarAction(!props.showRightSidebar);
              }}
              className="dropdown d-inline-block"
            ></div>
          </div>
        </div>
      </header>
    </React.Fragment>
  );
};

Header.propTypes = {
  changeSidebarType: PropTypes.func,
  leftMenu: PropTypes.any,
  leftSideBarType: PropTypes.any,
  showRightSidebar: PropTypes.any,
  showRightSidebarAction: PropTypes.func,
  t: PropTypes.any,
  toggleLeftmenu: PropTypes.func,
};

const mapStatetoProps = (state) => {
  const { layoutType, showRightSidebar, leftMenu, leftSideBarType } =
    state.Layout;
  return { layoutType, showRightSidebar, leftMenu, leftSideBarType };
};

export default connect(mapStatetoProps, {
  showRightSidebarAction,
  toggleLeftmenu,
  changeSidebarType,
})(withTranslation()(Header));
