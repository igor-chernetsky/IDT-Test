import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchStateDetail, fetchStates } from '../api';
import { useAppState } from '../context/AppStateContext';
import { useSelectedState } from '../hooks/useSelectedState';

function formatNumber(n) {
  return n.toLocaleString('en-US');
}

export default function StateDetail() {
  const { selectedState } = useSelectedState();
  const { isHighlighted } = useAppState();
  const highlighted = selectedState !== null && isHighlighted(selectedState);

  const { data: states, isLoading: statesLoading } = useQuery({
    queryKey: ['states'],
    queryFn: fetchStates,
  });

  const selectedMeta = useMemo(
    () => states?.find((s) => s.state === selectedState),
    [states, selectedState],
  );

  const { data, isLoading, error } = useQuery({
    queryKey: ['state', selectedMeta?.detail],
    queryFn: () => fetchStateDetail(selectedMeta.detail),
    enabled: !!selectedMeta?.detail,
  });

  if (!selectedState) {
    return (
      <main className="main">
        <p className="placeholder">Select a state from the sidebar</p>
      </main>
    );
  }

  if (statesLoading || !selectedMeta) {
    return <main className="main"><p className="main-status">Loading…</p></main>;
  }

  if (isLoading) {
    return <main className="main"><p className="main-status">Loading…</p></main>;
  }

  if (error) {
    return <main className="main"><p className="main-status error">Failed to load state data</p></main>;
  }

  const countyPopulationTotal = data.countyList.reduce(
    (sum, county) => sum + county.population,
    0,
  );
  const populationMismatch = countyPopulationTotal !== data.population;

  return (
    <main className={`main${highlighted ? ' main-highlighted' : ''}`}>
      <header className="state-header">
        <div className="state-title-row">
          <h1>{data.state}</h1>
          {highlighted && (
            <span className="state-highlight-badge">Highlighted</span>
          )}
          {populationMismatch ? (
            <p className="population-warning" role="alert">
              County total {formatNumber(countyPopulationTotal)} differs from state
              population {formatNumber(data.population)}
            </p>
          ) : (
            <p className="population-success" role="status">
              County total {formatNumber(countyPopulationTotal)} matches state population
            </p>
          )}
        </div>
        <div className="state-stats">
          <div className="stat">
            <span className="stat-label">Population</span>
            <span className="stat-value">{formatNumber(data.population)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Counties</span>
            <span className="stat-value">{data.counties}</span>
          </div>
        </div>
      </header>

      <section className="counties-section">
        <h2>Counties</h2>
        <div className="counties-table-wrapper">
          <table className="counties-table counties-table-header">
            <colgroup>
              <col className="col-county" />
              <col className="col-population" />
            </colgroup>
            <thead>
              <tr>
                <th>County</th>
                <th>Population</th>
              </tr>
            </thead>
          </table>
          <div className="counties-table-body">
            <table className="counties-table">
              <colgroup>
                <col className="col-county" />
                <col className="col-population" />
              </colgroup>
              <tbody>
                {data.countyList.map((county) => (
                  <tr key={county.county}>
                    <td>{county.county}</td>
                    <td>{formatNumber(county.population)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <table className="counties-table counties-table-footer">
            <colgroup>
              <col className="col-county" />
              <col className="col-population" />
            </colgroup>
            <tfoot>
              <tr>
                <td>Total population</td>
                <td>{formatNumber(countyPopulationTotal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </main>
  );
}
