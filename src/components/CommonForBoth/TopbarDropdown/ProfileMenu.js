// import React, { useState, useEffect } from 'react';
// import PropTypes from 'prop-types';
// import { Dropdown, DropdownToggle, DropdownMenu } from 'reactstrap';

// //i18n
// import { withTranslation } from 'react-i18next';
// // Redux
// import { connect } from 'react-redux';
// import { Link, useLocation } from 'react-router-dom';
// import withRouter from 'components/Common/withRouter';

// import { API_URL } from '../../../helpers/api_helper';
// import { GET_PROFILE_IMAGE } from '../../../helpers/url_helper';

// import user1 from '../../../assets/images/users/avatar-1.jpg';

// const ProfileMenu = (props) => {
//   const [menu, setMenu] = useState(false);
//   const [username, setusername] = useState('Admin');
//   const [role, setRole] = useState('Administrator');
//   const [userImage, setUserImage] = useState(user1);

//   const location = useLocation();
//   const isActive = location.pathname === '/profile';

//   useEffect(() => {
//     const loadUserData = () => {
//       const authData = localStorage.getItem('authUser');

//       if (authData) {
//         const obj = JSON.parse(authData);
//         if (obj.profile_image) {
//           setUserImage(obj.profile_image);
//         } else if (obj.email) {
//           const dynamicImageUrl = `${API_URL}${GET_PROFILE_IMAGE}?email=${obj.email}`;
//           setUserImage(dynamicImageUrl);
//         } else {
//           setUserImage(user1);
//         }

//         setusername(obj.name || obj.username || 'Admin');
//         setRole(obj.role || 'Administrator');
//       }
//     };

//     loadUserData();
//     window.addEventListener('profileUpdated', loadUserData);

//     return () => {
//       window.removeEventListener('profileUpdated', loadUserData);
//     };
//   }, [props.success]);

//   const toggleProfileMenu = () => {
//     setMenu((prev) => !prev);
//   };

//   return (
//     <React.Fragment>
//       <style>
//         {`
//           .custom-profile-popup {
//             border-radius: 8px;
//             padding: 8px;
//             box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
//             border: none;
//           }
//           .custom-profile-item {
//             border-radius: 6px;
//             padding: 10px 15px;
//             margin-bottom: 4px;
//             color: #495057;
//             font-weight: 500;
//             transition: all 0.2s ease;
//             display: flex;
//             align-items: center;
//           }
//           .custom-profile-item:hover,
//           .custom-profile-item.active {
//             background-color: rgba(40, 167, 69, 0.1) !important;
//             color: #28a745 !important;
//           }
//           .custom-profile-item i {
//             color: inherit;
//           }
//           .custom-logout-item {
//             color: #f46a6a;
//             margin-bottom: 0;
//           }
//           .custom-logout-item:hover {
//             background-color: rgba(244, 106, 106, 0.1) !important;
//             color: #f46a6a !important;
//           }
//           .profile-btn-wrapper:hover .profile-inner-card {
//             background: rgba(0, 0, 0, 0.25) !important;
//           }
//         `}
//       </style>

//       <Dropdown
//         isOpen={menu}
//         toggle={toggleProfileMenu}
//         className="w-100"
//         direction="up"
//       >
//         <DropdownToggle
//           tag="button"
//           className="btn shadow-none border-0 p-0 w-100 text-start profile-btn-wrapper"
//           id="page-header-user-dropdown"
//           style={{ backgroundColor: 'transparent', cursor: 'pointer' }}
//         >
//           <div
//             className="profile-inner-card"
//             style={{
//               pointerEvents: 'none',
//               background: 'rgba(0, 0, 0, 0.15)',
//               border: '1px solid rgba(255, 255, 255, 0.05)',
//               borderRadius: '12px',
//               padding: '10px 12px',
//               display: 'flex',
//               alignItems: 'center',
//               color: '#fff',
//               transition: 'all 0.3s ease',
//             }}
//           >
//             <img
//               className="rounded-circle"
//               src={userImage}
//               alt="User Avatar"
//               style={{ objectFit: 'cover', width: '36px', height: '36px' }}
//               onError={(e) => {
//                 e.target.src = user1;
//               }}
//             />
//             {/* Added profile-user-info class to hide text in condensed mode */}
//             <div
//               className="ms-2 flex-grow-1 profile-user-info"
//               style={{ overflow: 'hidden' }}
//             >
//               <h6
//                 className="m-0 font-size-14 text-truncate text-white"
//                 style={{ fontWeight: 600, textTransform: 'uppercase' }}
//               >
//                 {username}
//               </h6>
//               <p
//                 className="m-0 font-size-11 text-truncate"
//                 style={{
//                   color: 'rgba(255, 255, 255, 0.6)',
//                   textTransform: 'uppercase',
//                   letterSpacing: '0.5px',
//                 }}
//               >
//                 {role}
//               </p>
//             </div>
//             {/* Added profile-user-info class to hide icon in condensed mode */}
//             <i
//               className="mdi mdi-dots-vertical font-size-18 ms-1 profile-user-info"
//               style={{ color: 'rgba(255, 255, 255, 0.8)' }}
//             />
//           </div>
//         </DropdownToggle>

//         <DropdownMenu className="custom-profile-popup dropdown-menu-end mb-2 w-100">
//           <Link
//             to="/profile"
//             className={`dropdown-item custom-profile-item ${
//               isActive ? 'active' : ''
//             }`}
//             onClick={() => setMenu(false)}
//           >
//             <i className="bx bx-user font-size-16 align-middle me-2" />
//             {props.t('Profile')}
//           </Link>

//           <Link
//             to="/logout"
//             className="dropdown-item custom-profile-item custom-logout-item"
//             onClick={() => setMenu(false)}
//           >
//             <i className="bx bx-power-off font-size-16 align-middle me-2" />
//             <span>{props.t('Logout')}</span>
//           </Link>
//         </DropdownMenu>
//       </Dropdown>
//     </React.Fragment>
//   );
// };

// ProfileMenu.propTypes = {
//   success: PropTypes.any,
//   t: PropTypes.any,
// };

// const mapStatetoProps = (state) => {
//   const { error, success } = state.Profile;
//   return { error, success };
// };

// export default withRouter(
//   connect(mapStatetoProps, {})(withTranslation()(ProfileMenu))
// );
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Dropdown, DropdownToggle, DropdownMenu } from 'reactstrap';

// SweetAlert2
import Swal from 'sweetalert2';

//i18n
import { withTranslation } from 'react-i18next';
// Redux
import { connect } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import withRouter from 'components/Common/withRouter';

import { API_URL } from '../../../helpers/api_helper';
import { GET_PROFILE_IMAGE } from '../../../helpers/url_helper';

import user1 from '../../../assets/images/users/avatar-1.jpg';

const ProfileMenu = (props) => {
  const [menu, setMenu] = useState(false);
  const [username, setusername] = useState('Admin');
  const [role, setRole] = useState('Administrator');
  const [userImage, setUserImage] = useState(user1);

  const location = useLocation();
  const isActive = location.pathname === '/profile';

  useEffect(() => {
    const loadUserData = () => {
      const authData = localStorage.getItem('authUser');

      if (authData) {
        const obj = JSON.parse(authData);
        if (obj.profile_image) {
          setUserImage(obj.profile_image);
        } else if (obj.email) {
          const dynamicImageUrl = `${API_URL}${GET_PROFILE_IMAGE}?email=${obj.email}`;
          setUserImage(dynamicImageUrl);
        } else {
          setUserImage(user1);
        }

        setusername(obj.name || obj.username || 'Admin');
        setRole(obj.role || 'Administrator');
      }
    };

    loadUserData();
    window.addEventListener('profileUpdated', loadUserData);

    return () => {
      window.removeEventListener('profileUpdated', loadUserData);
    };
  }, [props.success]);

  const toggleProfileMenu = () => {
    setMenu((prev) => !prev);
  };

  // --- LOGOUT HANDLER WITH SWAL ---
  const handleLogout = (e) => {
    e.preventDefault(); // Stop immediate navigation
    setMenu(false); // Close dropdown

    Swal.fire({
      title: props.t('Are you sure?'),
      text: props.t('You will be logged out of your session!'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#28a745',
      cancelButtonColor: '#f46a6a',
      confirmButtonText: props.t('Yes, logout!'),
      cancelButtonText: props.t('Cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        // Redirect to logout route programmatically
        props.router.navigate('/logout');
      }
    });
  };

  return (
    <React.Fragment>
      <style>
        {`
          .custom-profile-popup {
            border-radius: 8px;
            padding: 8px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            border: none;
          }
          .custom-profile-item {
            border-radius: 6px;
            padding: 10px 15px;
            margin-bottom: 4px;
            color: #495057;
            font-weight: 500;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            cursor: pointer;
          }
          .custom-profile-item:hover,
          .custom-profile-item.active {
            background-color: rgba(40, 167, 69, 0.1) !important;
            color: #28a745 !important;
          }
          .custom-profile-item i {
            color: inherit;
          }
          .custom-logout-item {
            color: #f46a6a;
            margin-bottom: 0;
          }
          .custom-logout-item:hover {
            background-color: rgba(244, 106, 106, 0.1) !important;
            color: #f46a6a !important;
          }
          .profile-btn-wrapper:hover .profile-inner-card {
            background: rgba(0, 0, 0, 0.25) !important;
          }
        `}
      </style>

      <Dropdown
        isOpen={menu}
        toggle={toggleProfileMenu}
        className="w-100"
        direction="up"
      >
        <DropdownToggle
          tag="button"
          className="btn shadow-none border-0 p-0 w-100 text-start profile-btn-wrapper"
          id="page-header-user-dropdown"
          style={{ backgroundColor: 'transparent', cursor: 'pointer' }}
        >
          <div
            className="profile-inner-card"
            style={{
              pointerEvents: 'none',
              background: 'rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              color: '#fff',
              transition: 'all 0.3s ease',
            }}
          >
            <img
              className="rounded-circle"
              src={userImage}
              alt="User Avatar"
              style={{ objectFit: 'cover', width: '36px', height: '36px' }}
              onError={(e) => {
                e.target.src = user1;
              }}
            />
            <div
              className="ms-2 flex-grow-1 profile-user-info"
              style={{ overflow: 'hidden' }}
            >
              <h6
                className="m-0 font-size-14 text-truncate text-white"
                style={{ fontWeight: 600, textTransform: 'uppercase' }}
              >
                {username}
              </h6>
              <p
                className="m-0 font-size-11 text-truncate"
                style={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                {role}
              </p>
            </div>
            <i
              className="mdi mdi-dots-vertical font-size-18 ms-1 profile-user-info"
              style={{ color: 'rgba(255, 255, 255, 0.8)' }}
            />
          </div>
        </DropdownToggle>

        <DropdownMenu className="custom-profile-popup dropdown-menu-end mb-2 w-100">
          <Link
            to="/profile"
            className={`dropdown-item custom-profile-item ${
              isActive ? 'active' : ''
            }`}
            onClick={() => setMenu(false)}
          >
            <i className="bx bx-user font-size-16 align-middle me-2" />
            {props.t('Profile')}
          </Link>

          {/* Changed from Link to a div/button for Swal handling */}
          <div
            className="dropdown-item custom-profile-item custom-logout-item"
            onClick={handleLogout}
          >
            <i className="bx bx-power-off font-size-16 align-middle me-2" />
            <span>{props.t('Logout')}</span>
          </div>
        </DropdownMenu>
      </Dropdown>
    </React.Fragment>
  );
};

ProfileMenu.propTypes = {
  success: PropTypes.any,
  t: PropTypes.any,
  router: PropTypes.object, // Added for navigation
};

const mapStatetoProps = (state) => {
  const { error, success } = state.Profile;
  return { error, success };
};

export default withRouter(
  connect(mapStatetoProps, {})(withTranslation()(ProfileMenu))
);
