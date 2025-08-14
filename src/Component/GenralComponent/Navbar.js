import React from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { LockRounded } from "@mui/icons-material";

function Navbar(props) {
  const navigate = useNavigate();
  return (
    <nav class="navbar new_navbar navbar-expand-lg">
      <div class="container-fluid">
        {props.title}
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse  navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav new_navbar_items me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a
                class="nav-link active"
                aria-current="page"
                href="#"
                onClick={() => {
                  navigate("/admin/dashboard");
                }}
              >
                Users
              </a>
            </li>
            {localStorage.getItem("email") ? (
              <li class="nav-item">
                <a
                  class="nav-link active"
                  aria-current="page"
                  href="#"
                  onClick={() => {
                    navigate("/cart");
                  }}
                >
                  <LockRounded />
                </a>
              </li>
            ) : null}
          </ul>
          <div className="login_button">
            {localStorage.getItem("email") ? (
              <div class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {localStorage.getItem("email")}
                </a>
                <ul class="dropdown-menu">
                  <li>
                    <a class="dropdown-item" href="#">
                      My Order
                    </a>
                  </li>

                  <li>
                    <a class="dropdown-item" href="#">
                      My Profile
                    </a>
                  </li>

                  <hr />
                  <li>
                    <a class="dropdown-item">Logout</a>
                  </li>
                </ul>
              </div>
            ) : (
              <Button
                variant="outlined"
                onClick={() => {
                  navigate("/login");
                }}
              >
                Authenticate
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
