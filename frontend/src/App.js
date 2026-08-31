import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RankingsTable from './components/RankingsTable';
import AdminUpload from './components/AdminUpload';

// const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/rankings';
const API = process.env.REACT_APP_API_URL || 'https://backend-taupe-ten-61.vercel.app/api/rankings';

function App() {
  const [activeTab, setActiveTab] = useState('rankings');
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState('');
  const [year, setYear] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [search, setSearch] = useState('');
  const [sourcesList, setSourcesList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [countriesList, setCountriesList] = useState([]);
  const [categoryCards, setCategoryCards] = useState([]);
  const [cardsLoading, setCardsLoading] = useState(false);

  const fetchSources = async () => {
    try {
      const res = await axios.get(`${API}/sources`);
      setSourcesList(res.data.data || []);
      setCategoriesList(res.data.categories || []);
      setCountriesList(res.data.countries || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategoryCards = async () => {
    setCardsLoading(true);
    try {
      const res = await axios.get(`${API}/categories/top`);
      setCategoryCards(res.data.data || []);
    } catch (err) {
      console.error(err);
      setCategoryCards([]);
    } finally {
      setCardsLoading(false);
    }
  };

  const fetchRankings = async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };
      if (source) params.source = source;
      if (year) params.year = year;
      if (categoryFilter) params.category = categoryFilter;
      if (countryFilter) params.country = countryFilter;
      if (search) params.search = search;
      const res = await axios.get(API, { params });
      setRankings(res.data.data || []);
    } catch (err) {
      console.error(err);
      setRankings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSources();
    fetchCategoryCards();
  }, []);

  useEffect(() => {
    if (activeTab === 'rankings') {
      fetchRankings();
    }
  }, [activeTab, source, year, categoryFilter, countryFilter, search]);

  // Unique sources and years for filters
  const uniqueSources = [...new Set(sourcesList.map(s => s._id.source))];
  const uniqueYears = [...new Set(sourcesList.map(s => s._id.year))].sort((a, b) => b - a);
  const sortedCategories = [...categoriesList].sort((a, b) => a.localeCompare(b));
  const sortedCountries = [...countriesList].sort((a, b) => a.localeCompare(b));

  return (
    <div className="app">
      <header>
        <h1>University Rankings</h1>
        <p>Manual Excel/CSV Import System (MERN Stack)</p>
      </header>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'rankings' ? 'active' : ''}`}
          onClick={() => setActiveTab('rankings')}
        >
          View Rankings
        </button>
        <button
          className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('admin')}
        >
          Admin Upload
        </button>
      </div>

      {activeTab === 'rankings' && (
        <>
          <div className="category-cards">
            {cardsLoading ? (
              <div className="loading" style={{ gridColumn: '1 / -1' }}>Loading categories...</div>
            ) : (
              categoryCards.map((card) => (
                <div className="category-card" key={card.category}>
                  <div className="category-card-name">{card.category}</div>
                  {card.rank != null ? (
                    <>
                      <div className="category-card-rank">#{card.rank}</div>
                      <div className="category-card-university">
                        {card.website ? (
                          <a
                            href={card.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="university-link"
                          >
                            {card.university}
                          </a>
                        ) : (
                          card.university
                        )}
                      </div>
                      <div className="category-card-details">
                        {card.country && <span>{card.country}</span>}
                        {card.score != null && <span> — Score: {card.score}</span>}
                        {card.source && <span> — {card.source} {card.year}</span>}
                      </div>
                      <span
                        className="category-card-link"
                        onClick={() => setActiveTab('rankings')}
                      >
                        View Rankings →
                      </span>
                    </>
                  ) : (
                    <div className="category-card-empty">No data available</div>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="card">
          <h2>Top University Rankings</h2>
          <div className="filters">
            <select value={source} onChange={e => setSource(e.target.value)}>
              <option value="">All Sources</option>
              {uniqueSources.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select value={year} onChange={e => setYear(e.target.value)}>
              <option value="">All Years</option>
              {uniqueYears.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              {sortedCategories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select value={countryFilter} onChange={e => setCountryFilter(e.target.value)}>
              <option value="">All Countries</option>
              {sortedCountries.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Search university..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ minWidth: 180 }}
            />
            <button onClick={fetchRankings}>Refresh</button>
          </div>

          {loading ? (
            <div className="loading">Loading rankings...</div>
          ) : rankings.length === 0 ? (
            <div className="empty">
              No rankings found. Please upload data from Admin panel.
            </div>
          ) : (
            <RankingsTable rankings={rankings} />
          )}
        </div>
        </>
      )}

      {activeTab === 'admin' && (
        <AdminUpload
          apiUrl={API}
          onUploadSuccess={() => {
            fetchSources();
            setActiveTab('rankings');
          }}
        />
      )}
    </div>
  );
}

export default App;
