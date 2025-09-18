import Navbar from './compnents/Navbar';
import Login from './compnents/Login';
import Home from './compnents/Home';
import Register from './compnents/register';
import Contact from './compnents/Contact';
import SchemesPage from './compnents/SchemesPage';
import DiseaseIdentifier from './compnents/DiseaseIdentifier';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home Page with Weather */}
        <Route
          path="/"
          element={
            <>
              <Home />
             
            </>
          }
        />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Register Page */}
        <Route path="/register" element={<Register />} />

        {/* Contact Page */}
        <Route path="/contact" element={<Contact />} />

        {/* Schemes Page */}
        <Route path="/schemes" element={<SchemesPage />} />

        {/* Disease Identifier Page */}
        <Route path="/disease-identifier" element={<DiseaseIdentifier />} />
      </Routes>
    </Router>
  );
}

export default App;