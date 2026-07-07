import { Outlet } from 'react-router-dom';
import { AppStateProvider } from '../context/AppStateContext';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <AppStateProvider>
      <div className="app">
        <Sidebar title="States" />
        <Sidebar title="Search States" isSearchAvailable />
        <Outlet />
      </div>
    </AppStateProvider>
  );
}
