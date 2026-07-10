import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Homepage from './components/Homepage';
import Main from './components/Main';
import ConfirmedBooking from './components/ConfirmedBooking';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <nav className="main-nav" role="navigation">
          <div className="nav-logo">Little Lemon</div>
          <ul className="nav-links">
            <li><Link to="/"><button>Home</button></Link></li>
            <li><button onClick={() => {}}>About</button></li>
            <li><button onClick={() => {}}>Menu</button></li>
            <li><Link to="/reserve"><button>Reservations</button></Link></li>
            <li><button onClick={() => {}}>Order Online</button></li>
            <li><button onClick={() => {}}>Login</button></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/reserve" element={<Main />} />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>

        <footer className="main-footer">
          <div className="footer-grid">
            <div className="footer-brand"><h3>Little Lemon</h3></div>
            <div className="footer-links">
              <h5>Doormat Navigation</h5>
              <ul>
                <li><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link></li>
                <li><Link to="/reserve" style={{ color: 'white', textDecoration: 'none' }}>Reservations</Link></li>
              </ul>
            </div>
            <div className="footer-contact">
              <h5>Contact</h5>
              <p>123 Chicago Ave, IL</p>
              <p>(312) 555-0199</p>
            </div>
          </div>
          <p className="copyright">&copy; 2026 Little Lemon Restaurant. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
