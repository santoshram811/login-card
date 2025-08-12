import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomPage from './Components/WelcomPage';
import ProductDetails from './Components/ProductDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
