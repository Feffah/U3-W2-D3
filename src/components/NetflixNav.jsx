import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../assets/images/logo.png';
import { Link, NavLink } from "react-router";
import { Nav } from "react-bootstrap";

export default function NetflixNav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src={logo} alt="Netflix Logo" style={{ width: "100px", height: "55px" }} />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
            <Nav.Link as={Link} to={"/"} className="text-white">
              Home
            </Nav.Link>
            </li>
            <li className="nav-item">
            <Nav.Link as={Link} to={"/tvShow"} className="text-white">
              Tv Shows
            </Nav.Link>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold" href="#">Movies</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold" href="#">Recently Added</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-bold" href="#">My List</a>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <i className="bi bi-search me-3" style={{ color: "#f5f5f1", fontSize: "1.2em" }}></i>
            <div className="me-3 fw-bold" style={{ fontSize: "0.8em", color: "#f5f5f1" }}>KIDS</div>
            <i className="bi bi-bell me-3" style={{ color: "#f5f5f1", fontSize: "1.2em" }}></i>
            <i className="bi bi-person-circle" style={{ color: "#f5f5f1", fontSize: "1.5em" }}></i>
          </div>
        </div>
      </div>
    </nav>
  );
}