import { useNavigate, useParams } from 'react-router-dom';
import { decodeStateName } from '../utils/stateUrl';

export function useSelectedState() {
  const { name } = useParams();
  const navigate = useNavigate();

  const selectedState = name ? decodeStateName(name) : null;

  const selectState = (state) => {
    const path = new URL(state.detail, window.location.origin).pathname;
    navigate(path);
  };

  return { selectedState, selectState };
}
