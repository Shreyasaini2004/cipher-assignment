import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAssignment, executeQuery, getHint } from "../services/api";
import Editor from "../components/Editor";
import TableViewer from "../components/TableViewer";
import ResultTable from "../components/ResultTable";
import "../styles/assignment-page.scss";

export default function AssignmentPage() {
  const { id } = useParams();
  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [hint, setHint] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getAssignment(id).then((res) => {
      setAssignment(res.data);
      setQuery(`SELECT * FROM ${res.data.tables[0].name};`);
    });
  }, [id]);

  async function runQuery() {
    setError("");
    try {
      const result = await executeQuery({ assignmentId: id, query });
      setRows(result.data.rows);
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    }
  }

  async function askHint() {
    setHint("Loading...");
    const result = await getHint({ assignmentId: id, userQuery: query });
    setHint(result.data.hint);
  }

  if (!assignment) return <p>Loading...</p>;

  return (
    <div className="assignment-page">

      {/* LEFT SIDE — QUESTION + HINT */}
      <div className="left-section">
        <h2 className="title">{assignment.title}</h2>
        <p className="description">{assignment.description}</p>

        <button className="hint-btn" onClick={askHint}>Get Hint</button>
        {hint && <div className="hint-box">{hint}</div>}

        <h3 style={{ marginTop: "20px" }}>Sample Data</h3>
        <TableViewer tables={assignment.tables} />
      </div>

      {/* RIGHT SIDE — EDITOR + RUN + RESULT */}
      <div className="right-section">
        <Editor value={query} onChange={setQuery} />

        {/* RUN BUTTON BELOW EDITOR */}
        <button onClick={runQuery} className="run-btn">Run</button>

        {/* ERROR MESSAGE */}
        {error && <div className="error-box">{error}</div>}

        {/* NO RESULTS / RESULT TABLE */}
        {rows.length === 0 ? (
          <div className="no-results">No results</div>
        ) : (
          <ResultTable rows={rows} />
        )}
      </div>
    </div>
  );
}
