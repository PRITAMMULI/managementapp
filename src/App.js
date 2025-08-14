import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ProjectState from "./Component/Context/ProjectSatte";
import Signup from "./Component/Authetication/Signup";
import Home from "./Component/GenralComponent/Home";
import "./Component/GenralComponent/Global.css";
import Login from "./Component/Authetication/Login";
import ProtectedRoute from "./Component/ProtectedRoute";
import AdminDashboard from "./Component/GenralComponent/AdminDashboard";
import Members from "./Component/Member/Members";
function App() {
  const currentUser = {
    role: localStorage.getItem("role"), // For example: fetched from auth context or localStorage
  };
  return (
    <>
      <Router>
        <ProjectState>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Authentication" element={<Signup />} />
            <Route exact path="/login" element={<Login />} />
            {/* <Route exact path="/admin/dashboard" element={<AdminDashboard />} /> */}
            <Route
              path="/member"
              element={
                <ProtectedRoute
                  allowedRoles={["admin", "member"]}
                  currentUser={currentUser}
                >
                  <Members />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/dashboard"
              element={<AdminDashboard/>}
            />

            <Route
              path="/admin/*"
              element={
                <ProtectedRoute
                  allowedRoles={["admin"]}
                  currentUser={currentUser}
                >
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </ProjectState>
      </Router>
    </>
  );
}

export default App;
