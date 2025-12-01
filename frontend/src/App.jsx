import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import AssignmentList from "./pages/AssignmentList";
import AssignmentPage from "./pages/AssignmentPage";

export default function App() {
  return (
    <>
      <header className="header">
        <Link to="/"><h1>CipherSQLStudio</h1></Link>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<AssignmentList />} />
          <Route path="/assignments/:id" element={<AssignmentPage />} />
        </Routes>
      </main>
    </>
  );
}
