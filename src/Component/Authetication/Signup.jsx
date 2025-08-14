import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ProjectContext from "../Context/ProjectContext";
import Navbar from "../GenralComponent/Navbar";

const Signup = () => {
  const context = useContext(ProjectContext);
  const {
    errors,
    loading,
    message,
    formData,
    handleChange,
    handleRoleChange,
    handleSubmit,
  } = context;
  const navigate = useNavigate();

  return (
    <>
      <Navbar title="Signup" />
      <div className="signup-background">
        <div className="container">
          <div className="row">
            <div className="col-lg-3"></div>
            <div className="col-lg-6">
              <form id="form" onSubmit={handleSubmit}>
                <h1>Signup</h1>
                <p>
                  Create your account or{" "}
                  <span
                    style={{ cursor: "pointer", color: "rgb(230, 28, 230)" }}
                    onClick={() => navigate("/login")}
                  >
                    Signin
                  </span>
                </p>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.email && (
                    <small className="text-danger">{errors.email}</small>
                  )}
                </div>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.name && (
                    <small className="text-danger">{errors.name}</small>
                  )}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.password && (
                    <small className="text-danger">{errors.password}</small>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    name="cpassword"
                    value={formData.cpassword}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.cpassword && (
                    <small className="text-danger">{errors.cpassword}</small>
                  )}
                </div>

                {/* Role Selection (Select Dropdown) */}
                <div className="mb-3">
                  <label className="form-label">Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={(e) => handleRoleChange(e.target.value)}
                    className="form-control"
                  >
                    <option value="">Select a role</option>
                    <option value="Admin">Admin</option>
                    <option value="Member">Member</option>
                  </select>
                  {errors.role && (
                    <small className="text-danger">{errors.role}</small>
                  )}
                </div>

                {/* Submit Button */}
                <div
                  style={{ display: "flex", justifyContent: "center", marginTop: "15px" }}
                >
                  <button
                    type="submit"
                    className="btn signupBtn"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </div>

                {/* Message */}
                {message && <p className="mt-3 text-center">{message}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;

// import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ProjectContext from "../Context/ProjectContext";
// import Navbar from "../GenralComponent/Navbar";
// const Signup = () => {
//   const context = useContext(ProjectContext)
//   const { errors,
//         loading,
//         message,
//         formData,
//         handleChange,
//         handleRoleChange,
//         handleSubmit } = context
//   const navigate = useNavigate();

//   return (
//     <>
//     <Navbar title="Signup" />
//     <div className="signup-background">
//       <div className="container">
//         <div className="row">
//           <div className="col-lg-3"></div>
//           <div className="col-lg-6">
//             <form id="form" onSubmit={handleSubmit}>
//               <h1>Signup</h1>
//               <p>
//                 Create your account or{" "}
//                 <span
//                   style={{ cursor: "pointer", color: "rgb(230, 28, 230)" }}
//                   onClick={() => navigate("/login")}
//                 >
//                   Signin
//                 </span>
//               </p>

//               {/* Email */}
//               <div className="mb-3">
//                 <label className="form-label">Email address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="form-control"
//                 />
//                 {errors.email && <small className="text-danger">{errors.email}</small>}
//               </div>

//               {/* Name */}
//               <div className="mb-3">
//                 <label className="form-label">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="form-control"
//                 />
//                 {errors.name && <small className="text-danger">{errors.name}</small>}
//               </div>

//               {/* Password */}
//               <div className="mb-3">
//                 <label className="form-label">Password</label>
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   className="form-control"
//                 />
//                 {errors.password && <small className="text-danger">{errors.password}</small>}
//               </div>

//               {/* Confirm Password */}
//               <div className="mb-3">
//                 <label className="form-label">Confirm Password</label>
//                 <input
//                   type="password"
//                   name="cpassword"
//                   value={formData.cpassword}
//                   onChange={handleChange}
//                   className="form-control"
//                 />
//                 {errors.cpassword && <small className="text-danger">{errors.cpassword}</small>}
//               </div>

//               {/* Role Selection */}
//               <div style={{ display: "flex", justifyContent: "space-around" }}>
//                 <div className="form-check">
//                   <input
//                     className="form-check-input"
//                     style={{
//                       width: "20px",
//                       height: "20px",
//                       borderRadius: "50%",
//                       border: "2px solid black",
//                     }}
//                     value="Admin"
//                     type="radio"
//                     name="role"
//                     checked={formData.role === "Admin"}
//                     onChange={() => handleRoleChange("Admin")}
//                   />
//                   <label className="form-check-label">Admin</label>
//                 </div>
//                 <div className="form-check">
//                   <input
//                     className="form-check-input"
//                     style={{
//                       width: "20px",
//                       height: "20px",
//                       borderRadius: "50%",
//                       border: "2px solid black",
//                     }}
//                     type="radio"
//                     name="role"
//                     value="Member"
//                     checked={formData.role === "Member"}
//                     onChange={() => handleRoleChange("Member")}
//                   />
//                   <label className="form-check-label">Member</label>
//                 </div>
//               </div>
//               {errors.role && <small className="text-danger">{errors.role}</small>}

//               {/* Submit Button */}
//               <div style={{ display: "flex", justifyContent: "center", marginTop: "15px" }}>
//                 <button type="submit" className="btn signupBtn" disabled={loading}>
//                   {loading ? "Submitting..." : "Submit"}
//                 </button>
//               </div>

//               {/* Message */}
//               {message && <p className="mt-3 text-center">{message}</p>}
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//         </>

//   );
// };

// export default Signup;