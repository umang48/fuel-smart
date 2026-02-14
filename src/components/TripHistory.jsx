import React from 'react';
import { History, Calendar } from 'lucide-react';

const TripHistory = ({ history }) => {
    if (!history || history.length === 0) return null;

    return (
        <div className="card" style={{ marginTop: '2rem' }}>
            <h3 className="text-xl font-bold mb-4 flex items-center">
                <History className="text-primary" size={24} style={{ marginRight: '8px' }} />
                Recent Trips
            </h3>

            <div className="grid">
                {history.map((trip) => (
                    <div key={trip.id} className="p-3 border rounded-lg bg-slate-900 border-slate-700 flex justify-between items-center" style={{ padding: '0.75rem', border: '1px solid #334155', borderRadius: '0.5rem', background: '#0f172a', display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <div>
                            <div className="text-sm font-bold text-slate-300 flex items-center mb-1">
                                <Calendar size={14} className="mr-1" style={{ marginRight: '4px' }} /> {trip.date}
                            </div>
                            <div className="text-xs text-muted" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                                {trip.distance}km • {trip.vehicle} ({trip.traffic})
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-lg font-bold text-secondary">₹{trip.cost.toFixed(0)}</div>
                            <div className="text-xs text-muted" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                                {trip.fuelUsed.toFixed(1)}L
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TripHistory;
