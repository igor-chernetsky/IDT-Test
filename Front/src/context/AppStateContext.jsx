import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [highlightedStates, setHighlightedStates] = useState([]);

  const toggleHighlight = useCallback((stateName) => {
    setHighlightedStates((current) => (
      current.includes(stateName)
        ? current.filter((name) => name !== stateName)
        : [...current, stateName]
    ));
  }, []);

  const isHighlighted = useCallback(
    (stateName) => highlightedStates.includes(stateName),
    [highlightedStates],
  );

  const value = useMemo(() => ({
    highlightedStates,
    toggleHighlight,
    isHighlighted,
  }), [highlightedStates, toggleHighlight, isHighlighted]);

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}
