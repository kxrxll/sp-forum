import React, { useState, useEffect } from "react";
import BlogList from "./BlogList.jsx";
import BlogForm from "./BlogForm.jsx";
import SearchBar from "./SearchBar.jsx";
import TagFilter from "./TagFilter.jsx";

function App() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");

  const fetchArticles = async () => {
    const query = new URLSearchParams();
    if (tag) query.append("tag", tag);
    if (search) query.append("search", search);
    const res = await fetch(
      `http://localhost:8000/articles?${query.toString()}`
    );
    const data = await res.json();
    setArticles(data);
  };

  useEffect(() => {
    fetchArticles();
  }, [search, tag]);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "'Roboto', sans-serif",
        maxWidth: "1200px",
        margin: "auto",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1 style={{ color: "#2E4E3E" }}>Corporate Blog</h1>
        <BlogForm refresh={fetchArticles} />
      </header>

      <div style={{ display: "flex", marginBottom: "20px", gap: "10px" }}>
        <SearchBar search={search} setSearch={setSearch} />
        <TagFilter tag={tag} setTag={setTag} />
      </div>

      <BlogList articles={articles} refresh={fetchArticles} />
    </div>
  );
}

export default App;
