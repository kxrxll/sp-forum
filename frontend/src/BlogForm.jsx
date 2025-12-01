import { useState } from "react";

export default function BlogForm({ refresh }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:8000/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: Math.floor(Math.random() * 10000),
        title,
        content,
        tags: tags.split(",").map((t) => t.trim()),
        comments: [],
      }),
    });
    if (res.ok) {
      setTitle("");
      setContent("");
      setTags("");
      refresh();
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Create Article</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Add Article</button>
    </div>
  );
}
