import { useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';

const selectedStateKey = ['ui', 'selectedState'];
const highlightedStatesKey = ['ui', 'highlightedStates'];

function normalizeHighlightedStates(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') return [value];
  return [];
}

function useUiQueryState(queryKey) {
  const queryClient = useQueryClient();

  const { data = null } = useQuery({
    queryKey,
    queryFn: () => queryClient.getQueryData(queryKey) ?? null,
    initialData: null,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const setValue = useCallback((value) => {
    queryClient.setQueryData(queryKey, value);
  }, [queryClient, queryKey]);

  return [data, setValue];
}

export function useSelectedState() {
  const [selectedState, setSelectedState] = useUiQueryState(selectedStateKey);

  return {
    selectedState,
    selectState: setSelectedState,
  };
}

export function useHighlightedState() {
  const queryClient = useQueryClient();

  const { data: highlightedStates = [] } = useQuery({
    queryKey: highlightedStatesKey,
    queryFn: () => normalizeHighlightedStates(
      queryClient.getQueryData(highlightedStatesKey),
    ),
    initialData: [],
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const toggleHighlight = useCallback((stateName) => {
    const current = normalizeHighlightedStates(
      queryClient.getQueryData(highlightedStatesKey),
    );
    const next = current.includes(stateName)
      ? current.filter((name) => name !== stateName)
      : [...current, stateName];

    queryClient.setQueryData(highlightedStatesKey, next);
  }, [queryClient]);

  const isHighlighted = useCallback(
    (stateName) => highlightedStates.includes(stateName),
    [highlightedStates],
  );

  return {
    highlightedStates,
    toggleHighlight,
    isHighlighted,
  };
}
