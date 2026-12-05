// src/Pages/NotFoundPage.jsx
import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" style={{ color: "#007bff", textDecoration: "underline" }}>
        Return to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;