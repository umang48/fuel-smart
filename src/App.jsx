import React, { useState, useEffect } from 'react';
import FuelInput from './components/FuelInput';
import ResultsDisplay from './components/ResultsDisplay';
import TripHistory from './components/TripHistory';

function App() {
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('fuelSmartHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveToHistory = (tripData) => {
    const newTrip = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      distance: tripData.totalDistance,
      cost: tripData.totalCost,
      fuelUsed: tripData.fuelUsed,
      vehicle: tripData.vehicle || 'Unknown',
      traffic: tripData.trafficLabel || 'Unknown'
    };

    // Check if duplicate (simple check by ID or just keep appending)
    // Keep last 5 trips
    const updatedHistory = [newTrip, ...history].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem('fuelSmartHistory', JSON.stringify(updatedHistory));
  };

  const calculateResults = (data) => {
    let totalDistance = data.distance;
    if (data.tripType === 'round-trip') {
      totalDistance *= 2;
    }

    const effectiveMileage = data.mileage * data.trafficFactor;
    const fuelUsed = totalDistance / effectiveMileage;
    const totalCost = fuelUsed * data.fuelPrice;
    const costPerKm = totalCost / totalDistance;

    setResults({
      fuelUsed,
      totalCost,
      costPerKm,
      totalDistance,
      vehicle: data.vehicle,
      trafficLabel: data.trafficLabel,
      ...data
    });
  };

  return (
    <div className="container">
      <header className="header">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <img src="/icon.svg" alt="FuelSmart Logo" style={{ width: '48px', height: '48px' }} />
        </div>
        <h1>FuelSmart India</h1>
        <p style={{ color: '#94a3b8' }}>Mileage Mate for Indian Roads</p>
      </header>

      <main>
        <FuelInput onCalculate={calculateResults} />

        {results && (
          <ResultsDisplay
            results={results}
            onSave={() => saveToHistory(results)}
          />
        )}

        <TripHistory history={history} />
      </main>

      <footer style={{ marginTop: '3rem', textAlign: 'center', color: '#475569', fontSize: '0.8rem' }}>
        <p>© 2026 FuelSmart India | Optimized for Indian Roads</p>
        <p style={{ marginTop: '0.5rem' }}>
          Developed by <a href="https://github.com/umang48" target="_blank" rel="noopener noreferrer" style={{ color: '#ff6b35', textDecoration: 'none' }}>Umang Prajapati</a> | <a href="https://phptutorialpoints.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#2ec4b6', textDecoration: 'none' }}>PHPTutorialPoints</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
