import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import BlogGenerator from './pages/BlogGenerator';
import EmailCampaigns from './pages/EmailCampaigns';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/blogs" element={<BlogGenerator />} />
            <Route path="/emails" element={<EmailCampaigns />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;