import React, { useState } from 'react';
import { IndianRupee, Save, Check } from 'lucide-react';

const ResultsDisplay = ({ results, onSave }) => {
    const [saved, setSaved] = useState(false);

    if (!results) return null;

    const handleSave = () => {
        onSave();
        setSaved(true);
        // Reset saved state after 2 seconds to allow re-saving or just feedback
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="card" style={{ animation: 'fadeIn 0.5s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className="text-xl font-bold flex">
                    <IndianRupee className="text-primary" size={24} style={{ marginRight: '8px' }} />
                    Estimated Cost
                </h3>
                {onSave && (
                    <button
                        onClick={handleSave}
                        className="btn"
                        style={{
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.8rem',
                            background: saved ? '#10b981' : '#334155',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}
                        disabled={saved}
                    >
                        {saved ? <Check size={16} /> : <Save size={16} />}
                        {saved ? 'Saved' : 'Save Trip'}
                    </button>
                )}
            </div>

            <div className="results-grid">
                <div className="result-item">
                    <div className="result-label">Total Cost</div>
                    <div className="result-value">₹{results.totalCost.toFixed(2)}</div>
                </div>

                <div className="result-item">
                    <div className="result-label">Fuel Used</div>
                    <div className="result-value flex" style={{ justifyContent: 'center' }}>
                        {results.fuelUsed.toFixed(2)} <span style={{ fontSize: '1rem', marginLeft: '4px', opacity: 0.7 }}>L/Unit</span>
                    </div>
                </div>

                <div className="result-item">
                    <div className="result-label">Cost per KM</div>
                    <div className="result-value" style={{ fontSize: '1.2rem' }}>₹{results.costPerKm.toFixed(2)}</div>
                </div>

                <div className="result-item">
                    <div className="result-label">Monthly Estimate</div>
                    <div className="result-value" style={{ fontSize: '1.2rem' }}>₹{(results.totalCost * 22).toFixed(0)}</div>
                    <div className="result-label" style={{ fontSize: '0.6rem' }}>(22 working days)</div>
                </div>
            </div>

            <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
                * Estimates based on selected traffic conditions.
            </div>
        </div>
    );
};

export default ResultsDisplay;
