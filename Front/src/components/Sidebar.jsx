import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchStates } from '../api';
import { useAppState } from '../context/AppStateContext';
import { useSelectedState } from '../hooks/useSelectedState';

export default function Sidebar({ title, isSearchAvailable }) {
  const [search, setSearch] = useState('');
  const { selectedState, selectState } = useSelectedState();
  const { highlightedStates, toggleHighlight } = useAppState();
  const { data: states, isLoading, error } = useQuery({
    queryKey: ['states'],
    queryFn: fetchStates,
  });

  const visibleStates = useMemo(() => {
    if (!states) return [];
    if (!isSearchAvailable) return states;

    const query = search.trim().toLowerCase();
    if (!query) return states;
    return states.filter((s) => s.state.toLowerCase().includes(query));
  }, [states, search, isSearchAvailable]);

  const sidebarClass = `sidebar${isSearchAvailable ? ' sidebar-searchable' : ''}`;

  if (isLoading) {
    return <aside className={sidebarClass}><p className="sidebar-status">Loading states…</p></aside>;
  }

  if (error) {
    return <aside className={sidebarClass}><p className="sidebar-status error">Failed to load states</p></aside>;
  }

  return (
    <aside className={sidebarClass}>
      <h2 className="sidebar-title">{title}</h2>
      {isSearchAvailable && (
        <div className="sidebar-search">
          <input
            type="search"
            className="search-input"
            placeholder="Filter states…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}
      <ul className="state-list">
        {visibleStates.length === 0 ? (
          <li className="sidebar-empty">No states match your search</li>
        ) : (
          visibleStates.map((s) => (
            <li key={s.state}>
              <button
                type="button"
                className={[
                  'state-item',
                  selectedState === s.state && 'selected',
                  highlightedStates.includes(s.state) && 'highlighted',
                ].filter(Boolean).join(' ')}
                onClick={() => selectState(s)}
                onDoubleClick={() => toggleHighlight(s.state)}
              >
                {s.state}
              </button>
            </li>
          ))
        )}
      </ul>
    </aside>
  );
}
