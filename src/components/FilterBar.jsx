import './FilterBar.css';

const ALL_TAGS = ['All', 'React', 'Backend', 'Database', 'CSS', 'JavaScript', 'DevOps'];

function FilterBar({ activeTag, onTagChange, sort, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-tags">
        <span className="filter-label">Filter:</span>
        {ALL_TAGS.map((tag) => (
          <button
            key={tag}
            className={`tag-btn ${activeTag === tag ? 'active' : ''}`}
            onClick={() => onTagChange(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <select
        className="sort-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="popular">Most liked</option>
      </select>
    </div>
  );
}

export default FilterBar;
