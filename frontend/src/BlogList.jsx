import { useState } from "react";
import BlogDetail from "./BlogDetail.jsx";

export default function BlogList({ articles, refresh }) {
  const [selected, setSelected] = useState(null);

  if (selected)
    return (
      <BlogDetail
        article={selected}
        close={() => setSelected(null)}
        refresh={refresh}
      />
    );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "20px",
      }}
    >
      {articles.map((a) => (
        <div
          key={a.id}
          style={{
            border: "1px solid #D4A857",
            borderRadius: "12px",
            padding: "15px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
            background: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <h3 style={{ color: "#2E4E3E" }}>{a.title}</h3>
          <p style={{ color: "#555" }}>{a.content.substring(0, 120)}...</p>
          <div style={{ margin: "10px 0" }}>
            {a.tags.map((t, i) => (
              <span
                key={i}
                style={{
                  background: "#F3C6B8",
                  color: "#2E4E3E",
                  borderRadius: "6px",
                  padding: "3px 8px",
                  marginRight: "5px",
                  fontSize: "12px",
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <button
            onClick={() => setSelected(a)}
            style={{
              marginTop: "auto",
              padding: "8px 12px",
              background: "#D4A857",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Read More
          </button>
        </div>
      ))}
    </div>
  );
}
