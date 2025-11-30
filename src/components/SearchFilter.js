function SearchFilter({ onSearch, onFilter, filters = [] }) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedFilter, setSelectedFilter] = React.useState('all');
  const debouncedSearch = useDebounce(searchTerm, 300);

  React.useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
    onFilter(filter);
  };

  return (
    <div className="flex gap-4 mb-6">
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search leads..."
          className="input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => handleFilterChange('all')}
          className={`btn ${selectedFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
        >
          All
        </button>
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => handleFilterChange(filter.value)}
            className={`btn ${selectedFilter === filter.value ? 'btn-primary' : 'btn-secondary'}`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}