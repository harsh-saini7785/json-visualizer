import React from "react";
import "./JsonToolbar.css";

export default function JsonToolbar({
  onGenerate,
  onSearch,
  searchText,
  setSearchText,
  searchMsg,
  onCapture
}) {
  return (
    <header className="toolbar">
      <h2>JSON Tree Visualizer 🌳</h2>
      <button className="btn generate" onClick={onGenerate}>Generate</button>

      <input
        type="text"
        className="search-input"
        placeholder="Search by path (e.g. $.user.address.city)"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <button className="btn search" onClick={onSearch}>Search</button>
      <button className="btn search" onClick={onCapture}>
        Capture Tree
      </button>

      {searchMsg && (
        <span className="search-msg">{searchMsg}</span>
      )}
    </header>
  );
}
