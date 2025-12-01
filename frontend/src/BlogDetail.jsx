import { useState } from "react";

export default function BlogDetail({ article, close, refresh }) {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(article.comments || []);

  const addComment = async () => {
    if (!comment) return;
    const res = await fetch(
      `http://localhost:8000/articles/${article.id}/comments`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: "User", content: comment }),
      }
    );
    if (res.ok) {
      const data = await res.json();
      setComments([...comments, data]);
      setComment("");
    }
  };

  return (
    <div>
      <button
        onClick={close}
        style={{
          marginBottom: "10px",
          background: "#D4A857",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          borderRadius: "6px",
        }}
      >
        Back
      </button>
      <h2 style={{ color: "#2E4E3E" }}>{article.title}</h2>
      <p style={{ color: "#555" }}>{article.content}</p>
      <div style={{ margin: "10px 0" }}>
        {article.tags.map((t, i) => (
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

      <hr style={{ margin: "20px 0" }} />
      <h3>Comments</h3>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        {comments.map((c, i) => (
          <div
            key={i}
            style={{
              background: "#F9F6F2",
              padding: "8px",
              borderRadius: "8px",
            }}
          >
            <b style={{ color: "#2E4E3E" }}>{c.author}</b>:{" "}
            <span style={{ color: "#555" }}>{c.content}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add comment"
          style={{
            flex: "1",
            padding: "6px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={addComment}
          style={{
            background: "#D4A857",
            color: "#fff",
            border: "none",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
}
