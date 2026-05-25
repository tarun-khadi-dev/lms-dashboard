// // import PropTypes from 'prop-types';
// // import React from 'react';
// // import { connect } from 'react-redux';
// // import withRouter from 'components/Common/withRouter';

// // //i18n
// // import { withTranslation } from 'react-i18next';
// // import SidebarContent from './SidebarContent';

// // import { Link } from 'react-router-dom';

// // import logo from '../../assets/images/logo.svg';
// // import logoLightPng from '../../assets/images/logo-light.png';
// // import logoLightSvg from '../../assets/images/logo-light.svg';
// // import logoDark from '../../assets/images/logo-dark.png';

// // const Sidebar = (props) => {
// //   return (
// //     <React.Fragment>
// //       <div className="vertical-menu">
// //         <div className="navbar-brand-box">
// //           <Link to="/dashboard" className="logo logo-dark">
// //             <span className="logo-sm">
// //               <img src={logo} alt="" height="22" />
// //             </span>
// //             <span className="logo-lg">
// //               <img src={logoDark} alt="" height="17" />
// //             </span>
// //           </Link>

// //           <Link to="/dashboard" className="logo logo-light">
// //             <span className="logo-sm">
// //               <img src={logoLightSvg} alt="" height="22" />
// //             </span>
// //             <span className="logo-lg">
// //               <img src={logoLightPng} alt="" height="48" />
// //             </span>
// //           </Link>
// //         </div>
// //         <div data-simplebar className="h-100">
// //           {props.type !== 'condensed' ? <SidebarContent /> : <SidebarContent />}
// //         </div>
// //         <div className="sidebar-background"></div>
// //       </div>
// //     </React.Fragment>
// //   );
// // };

// // Sidebar.propTypes = {
// //   type: PropTypes.string,
// // };

// // const mapStatetoProps = (state) => {
// //   return {
// //     layout: state.Layout,
// //   };
// // };
// // export default connect(
// //   mapStatetoProps,
// //   {}
// // )(withRouter(withTranslation()(Sidebar)));

// import PropTypes from 'prop-types';
// import React from 'react';
// import { connect } from 'react-redux';
// import withRouter from 'components/Common/withRouter';

// //i18n
// import { withTranslation } from 'react-i18next';
// import SidebarContent from './SidebarContent';

// import { Link } from 'react-router-dom';

// import logo from '../../assets/images/logo.svg';
// import logoLightPng from '../../assets/images/logo-light.png';
// import logoLightSvg from '../../assets/images/logo-light.svg';
// import logoDark from '../../assets/images/logo-dark.png';

// // Import Profile Menu
// import ProfileMenu from '../CommonForBoth/TopbarDropdown/ProfileMenu';

// const Sidebar = (props) => {
//   return (
//     <React.Fragment>
//       <div className="vertical-menu">
//         <div className="navbar-brand-box">
//           <Link to="/dashboard" className="logo logo-dark">
//             <span className="logo-sm">
//               <img src={logo} alt="" height="22" />
//             </span>
//             <span className="logo-lg">
//               <img src={logoDark} alt="" height="17" />
//             </span>
//           </Link>

//           <Link to="/dashboard" className="logo logo-light">
//             <span className="logo-sm">
//               <img src={logoLightSvg} alt="" height="22" />
//             </span>
//             <span className="logo-lg">
//               <img src={logoLightPng} alt="" height="48" />
//             </span>
//           </Link>
//         </div>

//         {/* Added 90px padding bottom so the scrollable content clears the profile card */}
//         <div data-simplebar className="h-100" style={{ paddingBottom: '90px' }}>
//           {props.type !== 'condensed' ? <SidebarContent /> : <SidebarContent />}
//         </div>

//         {/* Pinned Profile to the bottom */}
//         <div
//           className="sidebar-bottom-actions px-3"
//           style={{
//             position: 'absolute',
//             bottom: '15px',
//             width: '100%',
//             zIndex: 1002,
//           }}
//         >
//           <ProfileMenu />
//         </div>

//         <div className="sidebar-background"></div>
//       </div>
//     </React.Fragment>
//   );
// };

// Sidebar.propTypes = {
//   type: PropTypes.string,
// };

// const mapStatetoProps = (state) => {
//   return {
//     layout: state.Layout,
//   };
// };
// export default connect(
//   mapStatetoProps,
//   {}
// )(withRouter(withTranslation()(Sidebar)));

import PropTypes from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import withRouter from 'components/Common/withRouter';

//i18n
import { withTranslation } from 'react-i18next';
import SidebarContent from './SidebarContent';

import { Link } from 'react-router-dom';

import logo from '../../assets/images/logo.svg';
import logoLightPng from '../../assets/images/logo-light.png';
import logoLightSvg from '../../assets/images/logo-light.svg';
import logoDark from '../../assets/images/logo-dark.png';

// Import Profile Menu
import ProfileMenu from '../CommonForBoth/TopbarDropdown/ProfileMenu';

const Sidebar = (props) => {
  return (
    <React.Fragment>
      <div className="vertical-menu">
        <div className="navbar-brand-box">
          <Link to="/dashboard" className="logo logo-dark">
            <span className="logo-sm">
              <img src={logo} alt="" height="22" />
            </span>
            <span className="logo-lg">
              <img src={logoDark} alt="" height="17" />
            </span>
          </Link>

          <Link to="/dashboard" className="logo logo-light">
            <span className="logo-sm">
              <img src={logoLightSvg} alt="" height="22" />
            </span>
            <span className="logo-lg">
              <img src={logoLightPng} alt="" height="48" />
            </span>
          </Link>
        </div>

        <div data-simplebar className="h-100" style={{ paddingBottom: '90px' }}>
          {props.type !== 'condensed' ? <SidebarContent /> : <SidebarContent />}
        </div>

        {/* Updated wrapper class for responsive padding */}
        <div
          className="sidebar-bottom-actions sidebar-profile-wrapper"
          style={{
            position: 'absolute',
            bottom: '15px',
            width: '100%',
            zIndex: 1002,
          }}
        >
          <ProfileMenu />
        </div>

        <div className="sidebar-background"></div>
      </div>
    </React.Fragment>
  );
};

Sidebar.propTypes = {
  type: PropTypes.string,
};

const mapStatetoProps = (state) => {
  return {
    layout: state.Layout,
  };
};
export default connect(
  mapStatetoProps,
  {}
)(withRouter(withTranslation()(Sidebar)));
