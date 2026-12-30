import { useState, useEffect, useMemo } from 'react';
import './App.css';
import { mockData, speakers } from './mockData';
import SessionList from './components/SessionList';
import Dashboard from './components/Dashboard';

function App() {
  console.log('%cApp Component Rendered', 'color: green; font-weight: bold;');
 const [sessions, setSessions] = useState(mockData.sessions);
  const [view, setView] = useState('list'); // 'list' or 'dashboard'
  const [filters, setFilters] = useState({
    searchTerm: '',
    speaker: 'all',
  });
  const [announcement,setAnnouncement]= useState('');



  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: value,
    }));
  };

const filteredSessions = useMemo(() => {
  console.log('Filtering sessions...');
  const filterStartTime = performance.now();

  const result = sessions.filter((session) => {
    const searchTermMatch = (session?.title || '')
      .toLowerCase()
      .includes((filters?.searchTerm || '').toLowerCase());
    const speakerMatch =
      !filters?.speaker ||
      filters.speaker === 'all' ||
      session.speaker === filters.speaker;
    return searchTermMatch && speakerMatch;
  });

  const filterEndTime = performance.now();
  console.log(
    `-> Session filtering took: ${(filterEndTime - filterStartTime).toFixed(2)} ms`
  );

  return result;
}, [sessions, filters]);

useEffect(() => {
  if (filteredSessions.length > 0) {
    setAnnouncement(`Found ${filteredSessions.length} sessions.`);
  } else {
    setAnnouncement('No sessions found for the current filters.');
  }
}, [sessions, filters.searchTerm, filters.speaker, filteredSessions.length]);

  return (
    <div className="App">
    <div className="visually-hidden" aria-live="polite" aria-atomic="true">
      {announcement}
    </div>
      <header className="app-header">
        <h1>EventFlow Analytics - Live!</h1>
        <nav className="view-toggle" aria-label="Main navigation">
  <button
    onClick={() => setView('list')}
    className={view === 'list' ? 'active' : ''}
    aria-current={view === 'list' ? 'page' : undefined}
  >
    List View
  </button>
  <button
    onClick={() => setView('dashboard')}
    className={view === 'dashboard' ? 'active' : ''}
    aria-current={view === 'dashboard' ? 'page' : undefined}
  >
    Dashboard View
  </button>
</nav>
      </header>
      <main>
        <section aria-labelledby="filter-heading">
  <h2 id="filter-heading" className="visually-hidden">Filter Controls</h2>
  <form className="filter-controls" onSubmit={(e) => e.preventDefault()}>
    <div>
      <label htmlFor="search-input">Search by title:</label>
      <input
        id="search-input"
        type="text"
        name="searchTerm"
        value={filters.searchTerm}
        onChange={handleFilterChange}
        className="filter-input"
      />
    </div>
    <div>
      <label htmlFor="speaker-select">Filter by speaker:</label>
      <select
  id="speaker-select"
  name="speaker"
  value={filters.speaker}
  onChange={handleFilterChange}
  className="filter-select"
>
  <option value="all">All Speakers</option>
  {speakers.map((speaker) => (
    <option key={speaker} value={speaker}>
      {speaker}
    </option>
  ))}
</select>
    </div>
  </form>
</section>

        
        {view === 'dashboard' ? (
          <Dashboard sessions={filteredSessions} />
        ) : (
          <SessionList sessions={filteredSessions} />
        )}

      </main>
    </div>
  );
}

export default App;