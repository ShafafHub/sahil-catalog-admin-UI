import { categories } from "../data/initialData";

function SearchFilter({ search, setSearch, category, setCategory }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilter;
