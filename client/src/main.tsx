import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles.css';
import Home from './pages/Home';
import Wrapped from './pages/Wrapped';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wrapped/:username" element={<Wrapped />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
