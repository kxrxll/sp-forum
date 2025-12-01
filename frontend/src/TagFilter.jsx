export default function TagFilter({ tag, setTag }) {
  return (
    <input
      placeholder="Filter by tag..."
      value={tag}
      onChange={(e) => setTag(e.target.value)}
      style={{
        marginBottom: "20px",
        width: "200px",
        padding: "5px",
        marginLeft: "10px",
      }}
    />
  );
}
