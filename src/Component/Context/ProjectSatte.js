import ProjectContext from "./ProjectContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProjectState(props) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    password: "",
    cpassword: "",
    role: "", // default role
  });

  console.log(formData);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle role change (radio button)
  const handleRoleChange = (role) => {
    console.log(role);
    setFormData({ ...formData, role });
  };

  // Form validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.cpassword !== formData.password) {
      newErrors.cpassword = "Passwords do not match";
    }

    if (!formData.role) {
      newErrors.role = "Please select a role";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      console.log(data);  
      if (res.ok) {
        setMessage("Account created successfully! Redirecting...");
        // setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  // const [loginformData, setloginFormData] = useState({
  //   email: "",
  //   password: "",
  // });

  // const [loginerrors, setloginErrors] = useState({});
  // const [loginloading, setloginLoading] = useState(false);
  // const [loginmessage, setloginMessage] = useState("");

  // // Handle input change
  // const handleLoginFormChange = (e) => {
  //   const { name, value } = e.target;
  //   setloginFormData({ ...loginformData, [name]: value });
  // };

  // // Validation
  // const validateloginForm = () => {
  //   let newErrors = {};

  //   if (!loginformData.email) {
  //     loginerrors.email = "Email is required";
  //   } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
  //     newErrors.email = "Invalid email format";
  //   }

  //   if (!loginformData.password) {
  //     newErrors.password = "Password is required";
  //   }

  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  // // Submit handler
  // const handleLoginSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log(loginformData);

  //   if (!validateForm()) return;

  //   setloginLoading(true);
  //   setloginMessage("");

  //   try {
  //     const res = await fetch("http://localhost:3000/api/auth/login", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       credentials: "include", // <-- includes cookies
  //       body: JSON.stringify(formData),
  //     });

  //     const data = await res.json();

  //     console.log(data);

  //     if (res.ok) {
  //       setMessage("Login successful! Redirecting...");
  //       setTimeout(() => navigate("/dashboard"), 2000); // redirect after login
  //     } else {
  //       setMessage(data.message || "Login failed");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setMessage("Something went wrong. Please try again.");
  //   }

  //   setLoading(false);
  // };

  return (
    <ProjectContext.Provider
      value={{
        errors,
        loading,
        message,
        formData,
        handleChange,
        handleRoleChange,
        handleSubmit
      }}
    >
      {props.children}
    </ProjectContext.Provider>
  );
}

export default ProjectState;
