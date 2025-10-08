import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-secondary py-4 mt-4">
      <div className="container">
        <div className="d-flex mb-3">
          <i className="bi bi-facebook me-2"></i>
          <i className="bi bi-instagram me-2"></i>
          <i className="bi bi-twitter-x me-2"></i>
          <i className="bi bi-youtube"></i>
        </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4">
          <div className="col mb-3">
            <p><a href="#" className="text-secondary text-decoration-none">Audio and Subtitles</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Media Center</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Privacy</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Contact us</a></p>
          </div>
          <div className="col mb-3">
            <p><a href="#" className="text-secondary text-decoration-none">Audio Description</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Investor Relations</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Legal Notices</a></p>
          </div>
          <div className="col mb-3">
            <p><a href="#" className="text-secondary text-decoration-none">Help Center</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Jobs</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Cookie Preferences</a></p>
          </div>
          <div className="col mb-3">
            <p><a href="#" className="text-secondary text-decoration-none">Gift Cards</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Terms of Use</a></p>
            <p><a href="#" className="text-secondary text-decoration-none">Corporate Information</a></p>
          </div>
        </div>

        <button className="btn btn-outline-secondary btn-sm mt-3">Service Code</button>
        <p className="mt-2" style={{ fontSize: "0.7rem" }}>© 1997-2023 Netflix, Inc.</p>
      </div>
    </footer>
  );
}
