import React, { useState } from 'react';
import { Search } from '@mui/icons-material';

const API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

function SearchBar({ setMeals, setLastSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false); // initially, loading is set to false because we are not fetching any data yet. It will be set to true when the search is initiated and back to false when the search is completed.

  const searchMeals = async () => {
    if (!searchTerm.trim()) return; // !searchTerm.trim() checks if the search term is empty or only whitespace. If it is, the function returns early and does not proceed with the search. This prevents unnecessary API calls with empty search terms.
    setLoading(true);  // if the search term is valid, we set loading to true to indicate that a search is in progress. This can be used to show a loading spinner or disable the search button while the search is being performed.
    setLastSearch(searchTerm);
    try {
      const response = await fetch(`${API_URL}${searchTerm}`);
      const data = await response.json()
      setMeals(data.meals || []);
    } catch (error) {
      console.error('Search failed:', error);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') searchMeals();
  };

  return (
    <div id="search-container" className="container text-center mt-4">
      <div className="input-group" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <input
          type="search"
          id="my-search"
          className="form-control bg-white"
          placeholder="Search for meals..."
          aria-label="Search for meals"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            height: '50px',
            borderRadius: '8px 0 0 8px',
            paddingLeft: '20px',
            background: 'white',
            color: '#212529',
            border: '2px solid #ddd',
            borderRight: 'none',
            transition: 'all 0.3s ease',
          }}
        />
        <button
          className="btn btn-danger px-4"
          type="button"
          id="search-button"
          onClick={searchMeals}
          disabled={loading}
          style={{
            height: '50px',
            borderRadius: '0 8px 8px 0',
            background: '#ff3044',
            border: '2px solid #ff3044',
            fontWeight: 500,
            minWidth: '120px',
          }}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              Searching...
            </>
          ) : (
            <>
              <Search sx={{ mr: 1 }} />
              Search
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default SearchBar;