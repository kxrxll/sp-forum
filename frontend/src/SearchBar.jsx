export default function SearchBar({ search, setSearch }) {
  return (
    <input
      placeholder="Search articles..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ marginBottom: "10px", width: "300px", padding: "5px" }}
    />
  );
}
