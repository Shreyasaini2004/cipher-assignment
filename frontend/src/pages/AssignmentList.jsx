import React, { useEffect, useState } from "react";
import { listAssignments } from "../services/api";
import { Link } from "react-router-dom";
import "../styles/assignment-list.scss";

export default function AssignmentList() {
  const [assignments, setAssignments] = useState([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  useEffect(() => {
    listAssignments().then(res => setAssignments(res.data));
  }, []);

  const filtered = assignments.filter(a => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty =
      difficulty === "All" || a.difficulty === difficulty;

    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="assignment-list">
      <h2>Assignments</h2>

      {/* FILTER BAR */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search assignments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <div className="count">Total: {filtered.length}</div>
      </div>

      {/* LIST */}
      <div className="assignment-list__grid">
        {filtered.map(a => (
          <Link key={a._id} to={`/assignments/${a._id}`} className="card">
            <h3 className="title">{a.title}</h3>
            <p className="desc">{a.description}</p>

            <span className={`tag ${a.difficulty.toLowerCase()}`}>
              {a.difficulty}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
