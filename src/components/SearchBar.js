import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * SearchBar Component
 * Standalone search bar component (alternative to navbar search)
 * Can be used on the home page for prominent search functionality
 */
function SearchBar() {
  // State for search input
  const [searchInput, setSearchInput] = useState('');
  
  // Navigation hook
  const navigate = useNavigate();

  /**
   * Handle search form submission
   */
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search/${searchInput}`);
      setSearchInput('');
    }
  };

  return (
    <div className="row mb-4">
      <div className="col-12">
        <form onSubmit={handleSearch}>
          <div className="input-group">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Search for news... (e.g., AI, India, Cricket, Tesla)"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button className="btn btn-primary btn-lg" type="submit">
              <i className="bi bi-search"></i> Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SearchBar;
