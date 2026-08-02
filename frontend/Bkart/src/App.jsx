import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css'; // Optional: for layout styling

const App = () => {
  return (
    <div className="site-wrapper">
      {/* 1. Header/Navigation */}
      <Navbar />

      {/* 2. Main Body Content */}
      <main className="main-content">
        <h1>Welcome to My Website</h1>
        <p>This is where your main body content will live.</p>
      </main>

      {/* 3. Footer */}
      <Footer />
    </div>
  );
};

export default App;
