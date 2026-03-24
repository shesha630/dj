function FilterBar({ filters, onChange, onSearch }) {
  return (
    <div className="filters">
      <input placeholder="Location" value={filters.location} onChange={(e) => onChange('location', e.target.value)} />
      <select value={filters.genre} onChange={(e) => onChange('genre', e.target.value)}>
        <option value="">All Genres</option>
        <option value="EDM">EDM</option>
        <option value="Bollywood">Bollywood</option>
        <option value="Hip-hop">Hip-hop</option>
      </select>
      <input type="number" placeholder="Min Price" value={filters.minPrice} onChange={(e) => onChange('minPrice', e.target.value)} />
      <input type="number" placeholder="Max Price" value={filters.maxPrice} onChange={(e) => onChange('maxPrice', e.target.value)} />
      <input type="number" placeholder="Min Rating" min="0" max="5" value={filters.minRating} onChange={(e) => onChange('minRating', e.target.value)} />
      <button className="btn btn-primary" onClick={onSearch}>Apply</button>
    </div>
  );
}

export default FilterBar;
