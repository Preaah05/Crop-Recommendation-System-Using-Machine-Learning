import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import HeroLayout from './components/HeroLayout';

const inputStyle = {
  width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: 'none', outline: 'none'
};
const cardStyle = {
  background: 'rgba(0,0,0,0.5)', padding: '2rem', borderRadius: '8px', maxWidth: '500px', color: 'white', backdropFilter: 'blur(10px)'
};

// Simplified global auth state for now
let isAuthenticated = false; 

const Home = () => {
  const navigate = useNavigate();
  return (
    <HeroLayout showNavLinks={true}>
      <div className="hero-buttons">
          <button onClick={() => navigate('/login')} className="btn">LOGIN TO CONTINUE</button>
          <button onClick={() => navigate('/register')} className="btn btn-search">REGISTER</button>
      </div>
    </HeroLayout>
  );
};

const Login = () => {
  const navigate = useNavigate();
  return (
    <HeroLayout showNavLinks={false}>
       <div style={cardStyle}>
          <h2 style={{marginBottom: '1rem'}}>Login</h2>
          <input type="email" placeholder="Email" style={inputStyle} />
          <input type="password" placeholder="Password" style={inputStyle} />
          <button className="btn" style={{width: '100%'}} onClick={() => {
              isAuthenticated = true; // In next phase, will be handled by Mongoose token
              navigate('/dashboard');
          }}>LOGIN (demo)</button>
        </div>
    </HeroLayout>
  );
};

const Register = () => {
    const navigate = useNavigate();
    return (
      <HeroLayout showNavLinks={false}>
         <div style={cardStyle}>
            <h2 style={{marginBottom: '1rem'}}>Register</h2>
            <input type="name" placeholder="Full Name" style={inputStyle} />
            <input type="email" placeholder="Email" style={inputStyle} />
            <input type="password" placeholder="Password" style={inputStyle} />
            <button className="btn" style={{width: '100%'}} onClick={() => {
              isAuthenticated = true; // In next phase, will be handled by Mongoose token
              navigate('/dashboard');
            }}>REGISTER (demo)</button>
          </div>
      </HeroLayout>
    );
};

const Dashboard = () => {
  const navigate = useNavigate();
  return (
    <HeroLayout showNavLinks={false}>
      {!isAuthenticated && <Navigate to="/login" />}
      <div style={{position: 'absolute', top: '20px', right: '20px'}}>
             <button className="btn" onClick={() => {isAuthenticated = false; navigate('/');}}>Logout</button>
      </div>
      <div className="hero-buttons">
          <button onClick={() => navigate('/predict')} className="btn">PREDICT NOW</button>
          <button onClick={() => navigate('/search')} className="btn btn-search">SEARCH CROP</button>
      </div>
    </HeroLayout>
  );
};

const PredictForm = () => {
    const [formData, setFormData] = useState({
      N: '', P: '', K: '', temperature: '', humidity: '', ph: '', rainfall: ''
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
        const response = await fetch(`${backendUrl}/api/predict`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            N: parseFloat(formData.N),
            P: parseFloat(formData.P),
            K: parseFloat(formData.K),
            temperature: parseFloat(formData.temperature),
            humidity: parseFloat(formData.humidity),
            ph: parseFloat(formData.ph),
            rainfall: parseFloat(formData.rainfall),
          })
        });
        const data = await response.json();
        setResult(data.recommended_crop);
      } catch (err) {
        alert("Failed to fetch recommendation. Make sure backend is running.");
      }
      setLoading(false);
    };
  
    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
  
    return (
      <HeroLayout showNavLinks={false}>
        {!isAuthenticated && <Navigate to="/login" />}
        <div style={cardStyle}>
            <h2 style={{marginBottom: '1rem', borderBottom: '2px solid #71AC2D', paddingBottom: '10px'}}>Crop Recommendation Form</h2>
            {result ? (
              <div style={{textAlign: 'center', padding: '20px 0'}}>
                <h3 style={{fontSize: '1.2rem', fontWeight: '400'}}>The best crop to plant is:</h3>
                <h1 style={{fontSize: '3rem', color: '#71AC2D', textTransform: 'capitalize', margin: '15px 0'}}>{result}</h1>
                <button className="btn btn-search" onClick={() => setResult(null)}>Predict Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between'}}>
                <div style={{width: '48%'}}><label>Nitrogen (mg/kg)</label><input required type="number" name="N" value={formData.N} onChange={handleChange} style={inputStyle} /></div>
                <div style={{width: '48%'}}><label>Phosphorous (mg/kg)</label><input required type="number" name="P" value={formData.P} onChange={handleChange} style={inputStyle} /></div>
                <div style={{width: '48%'}}><label>Potassium (mg/kg)</label><input required type="number" name="K" value={formData.K} onChange={handleChange} style={inputStyle} /></div>
                <div style={{width: '48%'}}><label>Temperature (°C)</label><input required type="number" name="temperature" value={formData.temperature} onChange={handleChange} style={inputStyle} /></div>
                <div style={{width: '48%'}}><label>Humidity (%)</label><input required type="number" name="humidity" value={formData.humidity} onChange={handleChange} style={inputStyle} /></div>
                <div style={{width: '48%'}}><label>Soil pH</label><input required type="number" step="0.1" name="ph" value={formData.ph} onChange={handleChange} style={inputStyle} /></div>
                <div style={{width: '100%'}}><label>Rainfall (mm)</label><input required type="number" name="rainfall" value={formData.rainfall} onChange={handleChange} style={inputStyle} /></div>
                
                <button type="submit" className="btn" style={{width: '100%', marginTop: '10px'}} disabled={loading}>
                  {loading ? 'Predicting...' : 'RECOMMEND CROP'}
                </button>
              </form>
            )}
        </div>
      </HeroLayout>
    );
};
  
const SearchCropForm = () => {
    return (
      <HeroLayout showNavLinks={false}>
         {!isAuthenticated && <Navigate to="/login" />}
         <div style={cardStyle}>
              <h2 style={{marginBottom: '1rem'}}>Search Crop database</h2>
              <input type="text" placeholder="E.g. Apple, Rice, Wheat..." style={inputStyle} />
              <button className="btn" style={{width: '100%'}} onClick={() => alert("Search backend integration next")}>SEARCH</button>
         </div>
      </HeroLayout>
    )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/predict" element={<PredictForm />} />
        <Route path="/search" element={<SearchCropForm />} />
      </Routes>
    </Router>
  );
}

export default App;
