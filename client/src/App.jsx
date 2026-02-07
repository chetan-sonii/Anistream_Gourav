/*C:\Users\Lenovo\Downloads\Anistream\client\src\App.jsx*/
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Watch from './pages/Watch'; // Import the new page
import { useSelector } from 'react-redux';

const App = () => {
  const { user } = useSelector(store => store.app);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={!user ? <Auth /> : <Navigate to="/browse" />} />
        <Route path="/browse" element={user ? <Home /> : <Navigate to="/" />} />
        
        {/* THIS IS THE FIX: Added the real Watch component */}
        <Route path="/watch/:id" element={user ? <Watch /> : <Navigate to="/" />} />
      
      </Routes>
    </BrowserRouter>
  );
};

export default App;