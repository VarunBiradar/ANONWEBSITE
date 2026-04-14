import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import MobileBottomNav from './components/Header/MobileBottomNav';
import NotificationToast from './components/Toast/NotificationToast';

function App() {
  return (
    <Router>
      <div className="overlay" data-overlay></div>
      <NotificationToast />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <MobileBottomNav />
    </Router>
  );
}

export default App;
