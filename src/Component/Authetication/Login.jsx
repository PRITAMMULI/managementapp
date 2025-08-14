import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProjectContext from "../Context/ProjectContext";
import Navbar from "../GenralComponent/Navbar";

function Login() {
  const navigate = useNavigate();
 
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // <-- includes cookies
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      console.log(data);

      if (res.ok) {
        setMessage("Login successful! Redirecting...");
        setTimeout(() => navigate("/dashboard"), 2000); // redirect after login
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <>
    <Navbar title="Login" />
    <div className="signup-background">
      <div className="container">
        <div className="row">
          <div className="col-lg-3"></div>
          <div className="col-lg-6">
            <form id="form" onSubmit={handleSubmit}>
              <h1>Login</h1>
              <p>
                Login to your account or{" "}
                <span
                  style={{ cursor: "pointer", color: "rgb(230, 28, 230)" }}
                  onClick={() => navigate("/Authentication")}
                >
                  Sign Up
                </span>
              </p>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  name="email"
                  //   value={formData.email}
                  onChange={handleChange}
                  className="form-control"
                />
                {errors.email && (
                  <small className="text-danger">{errors.email}</small>
                )}
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  //   value={formData.password}
                  onChange={handleChange}
                  className="form-control"
                />
                {errors.password && (
                  <small className="text-danger">{errors.password}</small>
                )}
              </div>

              {/* Submit */}
              <div style={{ display: "flex", justifyContent: "center" }}>
                <button
                  type="submit"
                  className="btn signupBtn"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Submit"}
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
}

export default Login;

// import React from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();
//   return (
//     <div className="signup-background">
//       <div className="container">
//         <div className="row">
//           <div className="col-lg-3"></div>
//           <div className="col-lg-6">
//             <form id="form">
//               <h1>Signup</h1>
//               <p>
//                 Login your account or{" "}
//                 <span
//                   style={{ cursor: "pointer", color: "rgb(230, 28, 230)" }}
//                   onClick={() => navigate("/Authentication")}
//                 >
//                   Sig Up
//                 </span>
//               </p>
//               <div class="mb-3">
//                 <label for="exampleInputEmail1" class="form-label">
//                   Email address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   class="form-control"
//                   //   id="exampleInputEmail1"
//                   aria-describedby="emailHelp"
//                 />
//               </div>

//               <div class="mb-3">
//                 <label for="exampleInputPassword1" class="form-label">
//                   Password
//                 </label>
//                 <input type="password" name="password" class="form-control" />
//               </div>

//               <div style={{ display: "flex", justifyContent: "center" }}>
//                 <button type="submit" class="btn signupBtn">
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>{" "}
//     </div>
//   );
// }

// export default Login;
