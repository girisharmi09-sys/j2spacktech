import React from 'react';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  const path = window.location.pathname;
  const isHome = path === '/' || path === '/index.html';

  return isHome ? <Home /> : <NotFound />;
}
