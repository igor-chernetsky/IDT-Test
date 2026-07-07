import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import StateDetail from './components/StateDetail';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<StateDetail />} />
        <Route path="state/:name" element={<StateDetail />} />
      </Route>
    </Routes>
  );
}
