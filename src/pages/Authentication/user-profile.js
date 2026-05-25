// import React, { useState, useEffect, useRef } from 'react';
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   Button,
//   Label,
//   Input,
//   FormFeedback,
//   Form,
//   Nav,
//   NavItem,
//   NavLink,
//   TabContent,
//   TabPane,
// } from 'reactstrap';

// // Formik Validation
// import * as Yup from 'yup';
// import { useFormik } from 'formik';

// // IMPORT DYNAMIC HELPERS
// import { post, API_URL } from '../../helpers/api_helper';
// import {
//   GET_PROFILE_IMAGE,
//   POST_USER_PROFILE,
//   POST_RESET_PASSWORD,
// } from '../../helpers/url_helper';

// import avatar from '../../assets/images/users/avatar-1.jpg';

// const UserProfile = () => {
//   document.title = 'Profile | LMS Dashboard';

//   const fileInputRef = useRef(null);

//   // Tab State
//   const [activeTab, setActiveTab] = useState('1');

//   // Password Visibility States
//   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // User Data States
//   const [name, setName] = useState('');
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [email, setEmail] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [role, setRole] = useState('LMS ADMINISTRATOR');
//   const [imgBase64, setImgBase64] = useState('');
//   const [originalEmail, setOriginalEmail] = useState('');

//   const [profileSuccess, setProfileSuccess] = useState('');
//   const [profileError, setProfileError] = useState('');
//   const [passSuccess, setPassSuccess] = useState('');
//   const [passError, setPassError] = useState('');

//   const [loadingProfile, setLoadingProfile] = useState(false);
//   const [loadingPass, setLoadingPass] = useState(false);

//   useEffect(() => {
//     const authUser = JSON.parse(localStorage.getItem('authUser') || '{}');
//     if (authUser.email) {
//       const fullName = authUser.name || '';
//       setName(fullName);

//       // Split full name into first and last name for the form
//       const nameParts = fullName.trim().split(' ');
//       setFirstName(nameParts[0] || '');
//       setLastName(nameParts.slice(1).join(' ') || '');

//       setEmail(authUser.email || '');
//       setMobile(authUser.mobile || '');
//       setRole(
//         authUser.role ? authUser.role.toUpperCase() : 'LMS ADMINISTRATOR'
//       );

//       if (!authUser.profile_image) {
//         const apiImageUrl = `${API_URL}${GET_PROFILE_IMAGE}?email=${authUser.email}`;
//         setImgBase64(apiImageUrl);
//       } else {
//         setImgBase64(authUser.profile_image);
//       }
//       setOriginalEmail(authUser.email || '');
//     }
//   }, []);

//   const handleImageClick = () => {
//     fileInputRef.current.click();
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 1024 * 1024) {
//         setProfileError('Image size should be less than 1MB');
//         return;
//       }
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImgBase64(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // --- FORMIK 1: PROFILE INFO ---
//   const profileValidation = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       firstName: firstName || '',
//       lastName: lastName || '',
//       useremail: email || '',
//       usermobile: mobile || '',
//     },
//     validationSchema: Yup.object({
//       firstName: Yup.string().required('Please enter your First Name'),
//       lastName: Yup.string().required('Please enter your Last Name'),
//       useremail: Yup.string()
//         .email('Invalid email format')
//         .required('Please enter your Email'),
//       usermobile: Yup.string()
//         .matches(/^[0-9]+$/, 'Mobile number must contain only digits')
//         .min(10, 'Minimum 10 digits required')
//         .required('Please enter your Mobile Number'),
//     }),
//     onSubmit: async (values) => {
//       try {
//         setLoadingProfile(true);
//         setProfileSuccess('');
//         setProfileError('');

//         // Combine first and last name back together for the database
//         const combinedName =
//           `${values.firstName.trim()} ${values.lastName.trim()}`.trim();

//         const payload = {
//           old_email: originalEmail,
//           name: combinedName,
//           new_email: values.useremail,
//           mobile: values.usermobile,
//           profile_image: imgBase64,
//         };

//         const data = await post(POST_USER_PROFILE, payload);

//         if (data.status === 'SUCCESS') {
//           const authData = JSON.parse(localStorage.getItem('authUser') || '{}');
//           const updatedUser = {
//             ...authData,
//             name: combinedName,
//             email: values.useremail,
//             mobile: values.usermobile,
//             profile_image: imgBase64,
//           };
//           localStorage.setItem('authUser', JSON.stringify(updatedUser));
//           window.dispatchEvent(new Event('profileUpdated'));

//           setProfileSuccess('Profile updated successfully');
//           setName(combinedName);
//           setFirstName(values.firstName);
//           setLastName(values.lastName);
//         } else {
//           setProfileError(data.message || 'Failed to update profile');
//         }
//       } catch (error) {
//         setProfileError('Server error updating profile.');
//       } finally {
//         setLoadingProfile(false);
//       }
//     },
//   });

//   // --- FORMIK 2: RESET PASSWORD ---
//   const passwordValidation = useFormik({
//     initialValues: {
//       currentPassword: '',
//       newPassword: '',
//       confirmPassword: '',
//     },
//     validationSchema: Yup.object({
//       currentPassword: Yup.string().required(
//         'Please enter your current password'
//       ),
//       newPassword: Yup.string()
//         .min(6, 'Password must be at least 6 characters')
//         .required('Please enter a new password'),
//       confirmPassword: Yup.string()
//         .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
//         .required('Please confirm your new password'),
//     }),
//     onSubmit: async (values, { resetForm }) => {
//       try {
//         setLoadingPass(true);
//         setPassSuccess('');
//         setPassError('');

//         const payload = {
//           email: originalEmail,
//           current_password: values.currentPassword,
//           new_password: values.newPassword,
//         };

//         const data = await post(POST_RESET_PASSWORD, payload);

//         if (data.status === 'SUCCESS') {
//           setPassSuccess('Password updated successfully');
//           resetForm();
//           setShowCurrentPassword(false);
//           setShowNewPassword(false);
//           setShowConfirmPassword(false);
//         } else {
//           setPassError(data.message || 'Incorrect current password');
//         }
//       } catch (error) {
//         setPassError('Server error updating password.');
//       } finally {
//         setLoadingPass(false);
//       }
//     },
//   });

//   return (
//     <React.Fragment>
//       <style>
//         {`
//           .custom-profile-card {
//             background-color: #2b5c3a;
//             border-radius: 12px;
//             color: white;
//             position: relative;
//             overflow: hidden;
//           }
//           .custom-profile-card::before {
//             content: '';
//             position: absolute;
//             top: -50px;
//             right: -50px;
//             width: 150px;
//             height: 150px;
//             background-color: rgba(255, 255, 255, 0.05);
//             border-radius: 50%;
//           }
//           .avatar-wrapper {
//             position: relative;
//             display: inline-block;
//             margin-bottom: 1.5rem;
//           }
//           .avatar-ring {
//             width: 120px;
//             height: 120px;
//             border-radius: 50%;
//             border: 2px solid rgba(255, 255, 255, 0.3);
//             padding: 8px;
//             margin: 0 auto;
//           }
//           .avatar-image {
//             width: 100%;
//             height: 100%;
//             border-radius: 50%;
//             object-fit: cover;
//             border: 2px solid #2b5c3a;
//           }
//           .status-dot-white {
//             position: absolute;
//             bottom: 5px;
//             right: 15px;
//             width: 22px;
//             height: 22px;
//             background-color: #ffffff;
//             border-radius: 50%;
//             border: 3px solid #2b5c3a;
//           }
//           .status-pill {
//             display: inline-flex;
//             align-items: center;
//             background-color: rgba(255, 255, 255, 0.15);
//             padding: 5px 16px;
//             border-radius: 50px;
//             font-size: 12px;
//             font-weight: 500;
//             margin-top: 1rem;
//             border: 1px solid rgba(255, 255, 255, 0.2);
//           }
//           .status-pill-dot {
//             width: 8px;
//             height: 8px;
//             background-color: #8be0a5;
//             border-radius: 50%;
//             margin-right: 8px;
//           }

//           /* Custom Tabs CSS */
//           .custom-tabs {
//             border-bottom: 1px solid #eef0f2;
//           }
//           .custom-tabs .nav-link {
//             color: #949ba2;
//             border: none;
//             background: transparent;
//             font-weight: 600;
//             padding: 15px 30px;
//             cursor: pointer;
//             border-bottom: 2px solid transparent;
//             transition: all 0.3s ease;
//           }
//           .custom-tabs .nav-link.active {
//             color: #1a2518;
//             border-bottom: 2px solid #2b5c3a;
//           }

//           /* Form Inputs */
//           .custom-input {
//             border: 1px solid #eef0f2;
//             border-radius: 6px;
//             padding: 10px 15px;
//             font-size: 14px;
//             box-shadow: none;
//           }
//           .custom-input:focus {
//             border-color: #2b5c3a;
//             box-shadow: 0 0 0 0.2rem rgba(43, 92, 58, 0.1);
//           }
//           .custom-label {
//             font-size: 11px;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             color: #949ba2;
//             font-weight: 600;
//             margin-bottom: 6px;
//           }

//           /* Password Eye Toggle Icon */
//           .password-toggle-icon {
//             position: absolute;
//             right: 15px;
//             top: 50%;
//             transform: translateY(-50%);
//             cursor: pointer;
//             color: #949ba2;
//             font-size: 18px;
//             z-index: 10;
//           }
//           .password-toggle-icon:hover {
//             color: #2b5c3a;
//           }

//           /* Buttons */
//           .btn-save {
//             background-color: #2b5c3a !important;
//             border-color: #2b5c3a !important;
//             border-radius: 6px;
//             padding: 8px 24px;
//             font-weight: 500;
//           }
//           .btn-discard {
//             background-color: #ffffff !important;
//             color: #495057 !important;
//             border: 1px solid #eef0f2 !important;
//             border-radius: 6px;
//             padding: 8px 24px;
//             font-weight: 500;
//           }
//         `}
//       </style>

//       <div
//         className="page-content"
//         style={{ backgroundColor: '#f6f8f5', minHeight: '100vh' }}
//       >
//         <Container fluid>
//           <Row className="mt-3">
//             {/* LEFT SECTION: AVATAR CARD */}
//             <Col xl={3} lg={4}>
//               <Card className="custom-profile-card shadow-sm border-0">
//                 <CardBody className="text-center p-5 d-flex flex-column align-items-center justify-content-center">
//                   <div
//                     className="avatar-wrapper"
//                     onClick={handleImageClick}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     <div className="avatar-ring">
//                       <img
//                         src={imgBase64 || avatar}
//                         alt="profile"
//                         className="avatar-image"
//                         onError={(e) => {
//                           e.target.src = avatar;
//                         }}
//                       />
//                     </div>
//                     <div className="status-dot-white"></div>

//                     {/* Hover Overlay for Upload */}
//                     <div
//                       className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center rounded-circle"
//                       style={{
//                         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//                         opacity: 0,
//                         transition: 'opacity 0.3s',
//                       }}
//                       onMouseEnter={(e) =>
//                         (e.currentTarget.style.opacity = '1')
//                       }
//                       onMouseLeave={(e) =>
//                         (e.currentTarget.style.opacity = '0')
//                       }
//                     >
//                       <i className="mdi mdi-camera text-white font-size-24"></i>
//                     </div>
//                   </div>

//                   <input
//                     type="file"
//                     ref={fileInputRef}
//                     onChange={handleImageChange}
//                     accept="image/*"
//                     style={{ display: 'none' }}
//                   />

//                   <h4
//                     className="text-white mb-1 fw-bold"
//                     style={{ fontSize: '22px' }}
//                   >
//                     {name}
//                   </h4>
//                   <p
//                     className="text-white-50 font-size-12 mb-0 text-uppercase fw-semibold"
//                     style={{ letterSpacing: '1px' }}
//                   >
//                     {role}
//                   </p>

//                   <hr
//                     style={{
//                       width: '80%',
//                       borderTop: '1px solid rgba(255,255,255,0.2)',
//                       margin: '20px 0',
//                     }}
//                   />

//                   <div className="status-pill">
//                     <div className="status-pill-dot"></div>
//                     Active
//                   </div>
//                 </CardBody>
//               </Card>
//             </Col>

//             {/* RIGHT SECTION: FORMS WITH TABS */}
//             <Col xl={9} lg={8}>
//               <Card
//                 className="shadow-sm border-0 h-100"
//                 style={{ borderRadius: '12px', border: '1px solid #e2e5e8' }}
//               >
//                 {/* TABS */}
//                 <Nav className="custom-tabs d-flex w-100">
//                   <NavItem className="flex-fill text-center">
//                     <NavLink
//                       className={activeTab === '1' ? 'active' : ''}
//                       onClick={() => setActiveTab('1')}
//                     >
//                       Edit profile
//                     </NavLink>
//                   </NavItem>
//                   <NavItem className="flex-fill text-center">
//                     <NavLink
//                       className={activeTab === '2' ? 'active' : ''}
//                       onClick={() => setActiveTab('2')}
//                     >
//                       Change password
//                     </NavLink>
//                   </NavItem>
//                 </Nav>

//                 <CardBody className="p-4 p-lg-5">
//                   <TabContent activeTab={activeTab}>
//                     {/* TAB 1: EDIT PROFILE */}
//                     <TabPane tabId="1">
//                       <h4
//                         className="fw-bold mb-1"
//                         style={{ color: '#1a2518', fontSize: '20px' }}
//                       >
//                         Edit profile
//                       </h4>
//                       <p className="text-muted font-size-14 mb-4">
//                         Update your personal details below.
//                       </p>

//                       {profileSuccess && (
//                         <div className="alert alert-success">
//                           {profileSuccess}
//                         </div>
//                       )}
//                       {profileError && (
//                         <div className="alert alert-danger">{profileError}</div>
//                       )}

//                       <Form
//                         onSubmit={(e) => {
//                           e.preventDefault();
//                           profileValidation.handleSubmit();
//                         }}
//                       >
//                         <Row>
//                           <Col md={6}>
//                             <div className="mb-4">
//                               <Label className="custom-label">First Name</Label>
//                               <Input
//                                 name="firstName"
//                                 type="text"
//                                 className="custom-input"
//                                 onChange={profileValidation.handleChange}
//                                 value={profileValidation.values.firstName}
//                                 invalid={
//                                   profileValidation.touched.firstName &&
//                                   !!profileValidation.errors.firstName
//                                 }
//                               />
//                               <FormFeedback>
//                                 {profileValidation.errors.firstName}
//                               </FormFeedback>
//                             </div>
//                           </Col>
//                           <Col md={6}>
//                             <div className="mb-4">
//                               <Label className="custom-label">Last Name</Label>
//                               <Input
//                                 name="lastName"
//                                 type="text"
//                                 className="custom-input"
//                                 onChange={profileValidation.handleChange}
//                                 value={profileValidation.values.lastName}
//                                 invalid={
//                                   profileValidation.touched.lastName &&
//                                   !!profileValidation.errors.lastName
//                                 }
//                               />
//                               <FormFeedback>
//                                 {profileValidation.errors.lastName}
//                               </FormFeedback>
//                             </div>
//                           </Col>
//                         </Row>
//                         <Row>
//                           <Col md={6}>
//                             <div className="mb-4">
//                               <Label className="custom-label">
//                                 Email Address
//                               </Label>
//                               <Input
//                                 name="useremail"
//                                 type="email"
//                                 className="custom-input"
//                                 onChange={profileValidation.handleChange}
//                                 value={profileValidation.values.useremail}
//                                 invalid={
//                                   profileValidation.touched.useremail &&
//                                   !!profileValidation.errors.useremail
//                                 }
//                               />
//                               <FormFeedback>
//                                 {profileValidation.errors.useremail}
//                               </FormFeedback>
//                             </div>
//                           </Col>
//                           <Col md={6}>
//                             <div className="mb-4">
//                               <Label className="custom-label">
//                                 Mobile Number
//                               </Label>
//                               <Input
//                                 name="usermobile"
//                                 type="text"
//                                 className="custom-input"
//                                 onChange={profileValidation.handleChange}
//                                 value={profileValidation.values.usermobile}
//                                 invalid={
//                                   profileValidation.touched.usermobile &&
//                                   !!profileValidation.errors.usermobile
//                                 }
//                               />
//                               <FormFeedback>
//                                 {profileValidation.errors.usermobile}
//                               </FormFeedback>
//                             </div>
//                           </Col>
//                         </Row>

//                         <div className="d-flex justify-content-end gap-3 mt-3">
//                           <Button
//                             type="button"
//                             className="btn-discard"
//                             onClick={() => profileValidation.resetForm()}
//                           >
//                             Discard
//                           </Button>
//                           <Button
//                             type="submit"
//                             disabled={loadingProfile}
//                             className="btn-save"
//                           >
//                             {loadingProfile ? 'Saving...' : 'Save changes'}
//                           </Button>
//                         </div>
//                       </Form>
//                     </TabPane>

//                     {/* TAB 2: CHANGE PASSWORD */}
//                     <TabPane tabId="2">
//                       <h4
//                         className="fw-bold mb-1"
//                         style={{ color: '#1a2518', fontSize: '20px' }}
//                       >
//                         Change password
//                       </h4>
//                       <p className="text-muted font-size-14 mb-4">
//                         Choose a strong password and don't reuse it for other
//                         accounts.
//                       </p>

//                       {passSuccess && (
//                         <div className="alert alert-success">{passSuccess}</div>
//                       )}
//                       {passError && (
//                         <div className="alert alert-danger">{passError}</div>
//                       )}

//                       <Form
//                         onSubmit={(e) => {
//                           e.preventDefault();
//                           passwordValidation.handleSubmit();
//                         }}
//                       >
//                         <Row>
//                           <Col md={12}>
//                             <div className="mb-4">
//                               <Label className="custom-label">
//                                 Current Password
//                               </Label>
//                               <div className="position-relative">
//                                 <Input
//                                   name="currentPassword"
//                                   type={
//                                     showCurrentPassword ? 'text' : 'password'
//                                   }
//                                   placeholder="Enter current password"
//                                   className="custom-input pe-5"
//                                   onChange={passwordValidation.handleChange}
//                                   value={
//                                     passwordValidation.values.currentPassword
//                                   }
//                                   invalid={
//                                     passwordValidation.touched
//                                       .currentPassword &&
//                                     !!passwordValidation.errors.currentPassword
//                                   }
//                                 />
//                                 <i
//                                   className={`mdi ${
//                                     showCurrentPassword
//                                       ? 'mdi-eye-off-outline'
//                                       : 'mdi-eye-outline'
//                                   } password-toggle-icon`}
//                                   onClick={() =>
//                                     setShowCurrentPassword(!showCurrentPassword)
//                                   }
//                                 ></i>
//                                 <FormFeedback>
//                                   {passwordValidation.errors.currentPassword}
//                                 </FormFeedback>
//                               </div>
//                             </div>
//                           </Col>
//                         </Row>
//                         <Row>
//                           <Col md={6}>
//                             <div className="mb-4">
//                               <Label className="custom-label">
//                                 New Password
//                               </Label>
//                               <div className="position-relative">
//                                 <Input
//                                   name="newPassword"
//                                   type={showNewPassword ? 'text' : 'password'}
//                                   placeholder="Enter new password"
//                                   className="custom-input pe-5"
//                                   onChange={passwordValidation.handleChange}
//                                   value={passwordValidation.values.newPassword}
//                                   invalid={
//                                     passwordValidation.touched.newPassword &&
//                                     !!passwordValidation.errors.newPassword
//                                   }
//                                 />
//                                 <i
//                                   className={`mdi ${
//                                     showNewPassword
//                                       ? 'mdi-eye-off-outline'
//                                       : 'mdi-eye-outline'
//                                   } password-toggle-icon`}
//                                   onClick={() =>
//                                     setShowNewPassword(!showNewPassword)
//                                   }
//                                 ></i>
//                                 <FormFeedback>
//                                   {passwordValidation.errors.newPassword}
//                                 </FormFeedback>
//                               </div>
//                             </div>
//                           </Col>
//                           <Col md={6}>
//                             <div className="mb-4">
//                               <Label className="custom-label">
//                                 Confirm Password
//                               </Label>
//                               <div className="position-relative">
//                                 <Input
//                                   name="confirmPassword"
//                                   type={
//                                     showConfirmPassword ? 'text' : 'password'
//                                   }
//                                   placeholder="Confirm new password"
//                                   className="custom-input pe-5"
//                                   onChange={passwordValidation.handleChange}
//                                   value={
//                                     passwordValidation.values.confirmPassword
//                                   }
//                                   invalid={
//                                     passwordValidation.touched
//                                       .confirmPassword &&
//                                     !!passwordValidation.errors.confirmPassword
//                                   }
//                                 />
//                                 <i
//                                   className={`mdi ${
//                                     showConfirmPassword
//                                       ? 'mdi-eye-off-outline'
//                                       : 'mdi-eye-outline'
//                                   } password-toggle-icon`}
//                                   onClick={() =>
//                                     setShowConfirmPassword(!showConfirmPassword)
//                                   }
//                                 ></i>
//                                 <FormFeedback>
//                                   {passwordValidation.errors.confirmPassword}
//                                 </FormFeedback>
//                               </div>
//                             </div>
//                           </Col>
//                         </Row>
//                         <div className="d-flex justify-content-end gap-3 mt-3 border-top pt-4">
//                           <Button
//                             type="button"
//                             className="btn-discard"
//                             onClick={() => passwordValidation.resetForm()}
//                           >
//                             Cancel
//                           </Button>
//                           <Button
//                             type="submit"
//                             disabled={loadingPass}
//                             className="btn-save"
//                           >
//                             {loadingPass ? 'Updating...' : 'Update password'}
//                           </Button>
//                         </div>
//                       </Form>
//                     </TabPane>
//                   </TabContent>
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>
//         </Container>
//       </div>
//     </React.Fragment>
//   );
// };

// export default UserProfile;

import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Label,
  Input,
  FormFeedback,
  Form,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from 'reactstrap';

// Formik Validation
import * as Yup from 'yup';
import { useFormik } from 'formik';

// IMPORT DYNAMIC HELPERS
import { post, API_URL } from '../../helpers/api_helper';
import {
  GET_PROFILE_IMAGE,
  POST_USER_PROFILE,
  POST_RESET_PASSWORD,
} from '../../helpers/url_helper';

import avatar from '../../assets/images/users/avatar-1.jpg';

const UserProfile = () => {
  document.title = 'Profile | LMS Dashboard';

  const fileInputRef = useRef(null);

  // Tab State
  const [activeTab, setActiveTab] = useState('1');

  // Password Visibility States
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // User Data States
  const [name, setName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState('LMS ADMINISTRATOR');
  const [imgBase64, setImgBase64] = useState('');
  const [initialImgBase64, setInitialImgBase64] = useState(''); // Added to track image changes
  const [originalEmail, setOriginalEmail] = useState('');

  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [passSuccess, setPassSuccess] = useState('');
  const [passError, setPassError] = useState('');

  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPass, setLoadingPass] = useState(false);

  useEffect(() => {
    const authUser = JSON.parse(localStorage.getItem('authUser') || '{}');
    if (authUser.email) {
      const fullName = authUser.name || '';
      setName(fullName);

      // Split full name into first and last name for the form
      const nameParts = fullName.trim().split(' ');
      setFirstName(nameParts[0] || '');
      setLastName(nameParts.slice(1).join(' ') || '');

      setEmail(authUser.email || '');
      setMobile(authUser.mobile || '');
      setRole(
        authUser.role ? authUser.role.toUpperCase() : 'LMS ADMINISTRATOR'
      );

      if (!authUser.profile_image) {
        const apiImageUrl = `${API_URL}${GET_PROFILE_IMAGE}?email=${authUser.email}`;
        setImgBase64(apiImageUrl);
        setInitialImgBase64(apiImageUrl);
      } else {
        setImgBase64(authUser.profile_image);
        setInitialImgBase64(authUser.profile_image);
      }
      setOriginalEmail(authUser.email || '');
    }
  }, []);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        setProfileError('Image size should be less than 1MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImgBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- FORMIK 1: PROFILE INFO ---
  const profileValidation = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: firstName || '',
      lastName: lastName || '',
      useremail: email || '',
      usermobile: mobile || '',
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('Please enter your First Name'),
      lastName: Yup.string().required('Please enter your Last Name'),
      useremail: Yup.string()
        .email('Invalid email format')
        .required('Please enter your Email'),
      usermobile: Yup.string()
        .matches(/^[0-9]+$/, 'Mobile number must contain only digits')
        .min(10, 'Minimum 10 digits required')
        .required('Please enter your Mobile Number'),
    }),
    onSubmit: async (values) => {
      try {
        setLoadingProfile(true);
        setProfileSuccess('');
        setProfileError('');

        // 1. Check if anything actually changed
        const hasFormChanged =
          values.firstName.trim() !== firstName ||
          values.lastName.trim() !== lastName ||
          values.useremail.trim() !== email ||
          values.usermobile.trim() !== mobile;
        const hasImageChanged = imgBase64 !== initialImgBase64;

        if (!hasFormChanged && !hasImageChanged) {
          setProfileSuccess('No changes have been made yet.');
          // 2. Hide message after 3 seconds
          setTimeout(() => {
            setProfileSuccess('');
          }, 3000);
          setLoadingProfile(false);
          return; // Stop execution here if no changes
        }

        // Combine first and last name back together for the database
        const combinedName =
          `${values.firstName.trim()} ${values.lastName.trim()}`.trim();

        const payload = {
          old_email: originalEmail,
          name: combinedName,
          new_email: values.useremail,
          mobile: values.usermobile,
          profile_image: imgBase64,
        };

        const data = await post(POST_USER_PROFILE, payload);

        if (data.status === 'SUCCESS') {
          const authData = JSON.parse(localStorage.getItem('authUser') || '{}');
          const updatedUser = {
            ...authData,
            name: combinedName,
            email: values.useremail,
            mobile: values.usermobile,
            profile_image: imgBase64,
          };
          localStorage.setItem('authUser', JSON.stringify(updatedUser));
          window.dispatchEvent(new Event('profileUpdated'));

          setProfileSuccess('Profile updated successfully');
          // Hide success message after 3 seconds
          setTimeout(() => {
            setProfileSuccess('');
          }, 3000);

          setName(combinedName);
          setFirstName(values.firstName);
          setLastName(values.lastName);
          setEmail(values.useremail);
          setMobile(values.usermobile);
          setInitialImgBase64(imgBase64); // Update initial image to new one
        } else {
          setProfileError(data.message || 'Failed to update profile');
        }
      } catch (error) {
        setProfileError('Server error updating profile.');
      } finally {
        setLoadingProfile(false);
      }
    },
  });

  // --- FORMIK 2: RESET PASSWORD ---
  const passwordValidation = useFormik({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required(
        'Please enter your current password'
      ),
      newPassword: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Please enter a new password'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
        .required('Please confirm your new password'),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoadingPass(true);
        setPassSuccess('');
        setPassError('');

        const payload = {
          email: originalEmail,
          current_password: values.currentPassword,
          new_password: values.newPassword,
        };

        const data = await post(POST_RESET_PASSWORD, payload);

        if (data.status === 'SUCCESS') {
          setPassSuccess('Password updated successfully');
          // Hide success message after 3 seconds
          setTimeout(() => {
            setPassSuccess('');
          }, 3000);
          resetForm();
          setShowCurrentPassword(false);
          setShowNewPassword(false);
          setShowConfirmPassword(false);
        } else {
          setPassError(data.message || 'Incorrect current password');
        }
      } catch (error) {
        setPassError('Server error updating password.');
      } finally {
        setLoadingPass(false);
      }
    },
  });

  return (
    <React.Fragment>
      <style>
        {`
          .custom-profile-card {
            background-color: #2b5c3a;
            border-radius: 12px;
            color: white;
            position: relative;
            overflow: hidden;
          }
          .custom-profile-card::before {
            content: '';
            position: absolute;
            top: -50px;
            right: -50px;
            width: 150px;
            height: 150px;
            background-color: rgba(255, 255, 255, 0.05);
            border-radius: 50%;
          }
          .avatar-wrapper {
            position: relative;
            display: inline-block;
            margin-bottom: 1.5rem;
          }
          .avatar-ring {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.3);
            padding: 8px;
            margin: 0 auto;
          }
          .avatar-image {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid #2b5c3a;
          }
          .status-dot-white {
            position: absolute;
            bottom: 5px;
            right: 15px;
            width: 22px;
            height: 22px;
            background-color: #ffffff;
            border-radius: 50%;
            border: 3px solid #2b5c3a;
          }
          .status-pill {
            display: inline-flex;
            align-items: center;
            background-color: rgba(255, 255, 255, 0.15);
            padding: 5px 16px;
            border-radius: 50px;
            font-size: 12px;
            font-weight: 500;
            margin-top: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .status-pill-dot {
            width: 8px;
            height: 8px;
            background-color: #8be0a5;
            border-radius: 50%;
            margin-right: 8px;
          }

          /* Custom Tabs CSS */
          .custom-tabs {
            border-bottom: 1px solid #eef0f2;
          }
          .custom-tabs .nav-link {
            color: #949ba2;
            border: none;
            background: transparent;
            font-weight: 600;
            padding: 15px 30px;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            transition: all 0.3s ease;
          }
          .custom-tabs .nav-link.active {
            color: #1a2518;
            border-bottom: 2px solid #2b5c3a;
          }

          /* Form Inputs */
          .custom-input {
            border: 1px solid #eef0f2;
            border-radius: 6px;
            padding: 10px 15px;
            font-size: 14px;
            box-shadow: none;
          }
          .custom-input:focus {
            border-color: #2b5c3a;
            box-shadow: 0 0 0 0.2rem rgba(43, 92, 58, 0.1);
          }
          .custom-label {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #949ba2;
            font-weight: 600;
            margin-bottom: 6px;
          }

          /* Password Eye Toggle Icon */
          .password-toggle-icon {
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
            color: #949ba2;
            font-size: 18px;
            z-index: 10;
          }
          .password-toggle-icon:hover {
            color: #2b5c3a;
          }

          /* Buttons */
          .btn-save {
            background-color: #2b5c3a !important;
            border-color: #2b5c3a !important;
            border-radius: 6px;
            padding: 8px 24px;
            font-weight: 500;
          }
          .btn-discard {
            background-color: #ffffff !important;
            color: #495057 !important;
            border: 1px solid #eef0f2 !important;
            border-radius: 6px;
            padding: 8px 24px;
            font-weight: 500;
          }
        `}
      </style>

      <div
        className="page-content"
        style={{ backgroundColor: '#f6f8f5', minHeight: '100vh' }}
      >
        <Container fluid>
          <Row className="mt-3">
            {/* LEFT SECTION: AVATAR CARD */}
            <Col xl={3} lg={4}>
              <Card className="custom-profile-card shadow-sm border-0 h-100">
                <CardBody className="text-center p-5 d-flex flex-column align-items-center justify-content-center">
                  <div
                    className="avatar-wrapper"
                    onClick={handleImageClick}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="avatar-ring">
                      <img
                        src={imgBase64 || avatar}
                        alt="profile"
                        className="avatar-image"
                        onError={(e) => {
                          e.target.src = avatar;
                        }}
                      />
                    </div>
                    <div className="status-dot-white"></div>

                    {/* Hover Overlay for Upload */}
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center rounded-circle"
                      style={{
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        opacity: 0,
                        transition: 'opacity 0.3s',
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.opacity = '1')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.opacity = '0')
                      }
                    >
                      <i className="mdi mdi-camera text-white font-size-24"></i>
                    </div>
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />

                  <h4
                    className="text-white mb-1 fw-bold"
                    style={{ fontSize: '22px' }}
                  >
                    {name}
                  </h4>
                  <p
                    className="text-white-50 font-size-12 mb-0 text-uppercase fw-semibold"
                    style={{ letterSpacing: '1px' }}
                  >
                    {role}
                  </p>

                  <hr
                    style={{
                      width: '80%',
                      borderTop: '1px solid rgba(255,255,255,0.2)',
                      margin: '20px 0',
                    }}
                  />

                  <div className="status-pill">
                    <div className="status-pill-dot"></div>
                    Active
                  </div>
                </CardBody>
              </Card>
            </Col>

            {/* RIGHT SECTION: FORMS WITH TABS */}
            <Col xl={9} lg={8}>
              <Card
                className="shadow-sm border-0 h-100"
                style={{ borderRadius: '12px', border: '1px solid #e2e5e8' }}
              >
                {/* TABS */}
                <Nav className="custom-tabs d-flex w-100">
                  <NavItem className="flex-fill text-center">
                    <NavLink
                      className={activeTab === '1' ? 'active' : ''}
                      onClick={() => setActiveTab('1')}
                    >
                      Edit profile
                    </NavLink>
                  </NavItem>
                  <NavItem className="flex-fill text-center">
                    <NavLink
                      className={activeTab === '2' ? 'active' : ''}
                      onClick={() => setActiveTab('2')}
                    >
                      Change password
                    </NavLink>
                  </NavItem>
                </Nav>

                <CardBody className="p-4 p-lg-5">
                  <TabContent activeTab={activeTab}>
                    {/* TAB 1: EDIT PROFILE */}
                    <TabPane tabId="1">
                      <h4
                        className="fw-bold mb-1"
                        style={{ color: '#1a2518', fontSize: '20px' }}
                      >
                        Edit profile
                      </h4>
                      <p className="text-muted font-size-14 mb-4">
                        Update your personal details below.
                      </p>

                      {profileSuccess && (
                        <div
                          className={`alert ${
                            profileSuccess.includes('No changes')
                              ? 'alert-info'
                              : 'alert-success'
                          }`}
                        >
                          {profileSuccess}
                        </div>
                      )}
                      {profileError && (
                        <div className="alert alert-danger">{profileError}</div>
                      )}

                      <Form
                        onSubmit={(e) => {
                          e.preventDefault();
                          profileValidation.handleSubmit();
                        }}
                      >
                        <Row>
                          <Col md={6}>
                            <div className="mb-4">
                              <Label className="custom-label">First Name</Label>
                              <Input
                                name="firstName"
                                type="text"
                                className="custom-input"
                                onChange={profileValidation.handleChange}
                                value={profileValidation.values.firstName}
                                invalid={
                                  profileValidation.touched.firstName &&
                                  !!profileValidation.errors.firstName
                                }
                              />
                              <FormFeedback>
                                {profileValidation.errors.firstName}
                              </FormFeedback>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="mb-4">
                              <Label className="custom-label">Last Name</Label>
                              <Input
                                name="lastName"
                                type="text"
                                className="custom-input"
                                onChange={profileValidation.handleChange}
                                value={profileValidation.values.lastName}
                                invalid={
                                  profileValidation.touched.lastName &&
                                  !!profileValidation.errors.lastName
                                }
                              />
                              <FormFeedback>
                                {profileValidation.errors.lastName}
                              </FormFeedback>
                            </div>
                          </Col>
                        </Row>
                        <Row>
                          <Col md={6}>
                            <div className="mb-4">
                              <Label className="custom-label">
                                Email Address
                              </Label>
                              <Input
                                name="useremail"
                                type="email"
                                className="custom-input"
                                onChange={profileValidation.handleChange}
                                value={profileValidation.values.useremail}
                                invalid={
                                  profileValidation.touched.useremail &&
                                  !!profileValidation.errors.useremail
                                }
                              />
                              <FormFeedback>
                                {profileValidation.errors.useremail}
                              </FormFeedback>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="mb-4">
                              <Label className="custom-label">
                                Mobile Number
                              </Label>
                              <Input
                                name="usermobile"
                                type="text"
                                className="custom-input"
                                onChange={profileValidation.handleChange}
                                value={profileValidation.values.usermobile}
                                invalid={
                                  profileValidation.touched.usermobile &&
                                  !!profileValidation.errors.usermobile
                                }
                              />
                              <FormFeedback>
                                {profileValidation.errors.usermobile}
                              </FormFeedback>
                            </div>
                          </Col>
                        </Row>

                        <div className="d-flex justify-content-end gap-3 mt-3">
                          <Button
                            type="button"
                            className="btn-discard"
                            onClick={() => profileValidation.resetForm()}
                          >
                            Discard
                          </Button>
                          <Button
                            type="submit"
                            disabled={loadingProfile}
                            className="btn-save"
                          >
                            {loadingProfile ? 'Saving...' : 'Save changes'}
                          </Button>
                        </div>
                      </Form>
                    </TabPane>

                    {/* TAB 2: CHANGE PASSWORD */}
                    <TabPane tabId="2">
                      <h4
                        className="fw-bold mb-1"
                        style={{ color: '#1a2518', fontSize: '20px' }}
                      >
                        Change password
                      </h4>
                      <p className="text-muted font-size-14 mb-4">
                        Choose a strong password and don't reuse it for other
                        accounts.
                      </p>

                      {passSuccess && (
                        <div className="alert alert-success">{passSuccess}</div>
                      )}
                      {passError && (
                        <div className="alert alert-danger">{passError}</div>
                      )}

                      <Form
                        onSubmit={(e) => {
                          e.preventDefault();
                          passwordValidation.handleSubmit();
                        }}
                      >
                        <Row>
                          <Col md={12}>
                            <div className="mb-4">
                              <Label className="custom-label">
                                Current Password
                              </Label>
                              <div className="position-relative">
                                <Input
                                  name="currentPassword"
                                  type={
                                    showCurrentPassword ? 'text' : 'password'
                                  }
                                  placeholder="Enter current password"
                                  className="custom-input pe-5"
                                  onChange={passwordValidation.handleChange}
                                  value={
                                    passwordValidation.values.currentPassword
                                  }
                                  invalid={
                                    passwordValidation.touched
                                      .currentPassword &&
                                    !!passwordValidation.errors.currentPassword
                                  }
                                />
                                <i
                                  className={`mdi ${
                                    showCurrentPassword
                                      ? 'mdi-eye-off-outline'
                                      : 'mdi-eye-outline'
                                  } password-toggle-icon`}
                                  onClick={() =>
                                    setShowCurrentPassword(!showCurrentPassword)
                                  }
                                ></i>
                                <FormFeedback>
                                  {passwordValidation.errors.currentPassword}
                                </FormFeedback>
                              </div>
                            </div>
                          </Col>
                        </Row>
                        <Row>
                          <Col md={6}>
                            <div className="mb-4">
                              <Label className="custom-label">
                                New Password
                              </Label>
                              <div className="position-relative">
                                <Input
                                  name="newPassword"
                                  type={showNewPassword ? 'text' : 'password'}
                                  placeholder="Enter new password"
                                  className="custom-input pe-5"
                                  onChange={passwordValidation.handleChange}
                                  value={passwordValidation.values.newPassword}
                                  invalid={
                                    passwordValidation.touched.newPassword &&
                                    !!passwordValidation.errors.newPassword
                                  }
                                />
                                <i
                                  className={`mdi ${
                                    showNewPassword
                                      ? 'mdi-eye-off-outline'
                                      : 'mdi-eye-outline'
                                  } password-toggle-icon`}
                                  onClick={() =>
                                    setShowNewPassword(!showNewPassword)
                                  }
                                ></i>
                                <FormFeedback>
                                  {passwordValidation.errors.newPassword}
                                </FormFeedback>
                              </div>
                            </div>
                          </Col>
                          <Col md={6}>
                            <div className="mb-4">
                              <Label className="custom-label">
                                Confirm Password
                              </Label>
                              <div className="position-relative">
                                <Input
                                  name="confirmPassword"
                                  type={
                                    showConfirmPassword ? 'text' : 'password'
                                  }
                                  placeholder="Confirm new password"
                                  className="custom-input pe-5"
                                  onChange={passwordValidation.handleChange}
                                  value={
                                    passwordValidation.values.confirmPassword
                                  }
                                  invalid={
                                    passwordValidation.touched
                                      .confirmPassword &&
                                    !!passwordValidation.errors.confirmPassword
                                  }
                                />
                                <i
                                  className={`mdi ${
                                    showConfirmPassword
                                      ? 'mdi-eye-off-outline'
                                      : 'mdi-eye-outline'
                                  } password-toggle-icon`}
                                  onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                  }
                                ></i>
                                <FormFeedback>
                                  {passwordValidation.errors.confirmPassword}
                                </FormFeedback>
                              </div>
                            </div>
                          </Col>
                        </Row>
                        <div className="d-flex justify-content-end gap-3 mt-3 border-top pt-4">
                          <Button
                            type="button"
                            className="btn-discard"
                            onClick={() => passwordValidation.resetForm()}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            disabled={loadingPass}
                            className="btn-save"
                          >
                            {loadingPass ? 'Updating...' : 'Update password'}
                          </Button>
                        </div>
                      </Form>
                    </TabPane>
                  </TabContent>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default UserProfile;
