import Sidebar from './components/Sidebar';
import StateDetail from './components/StateDetail';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Sidebar title="States" />
      <Sidebar title="Search States" isSearchAvailable />
      <StateDetail />
    </div>
  );
}
